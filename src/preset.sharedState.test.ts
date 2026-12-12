import { watch } from 'node:fs';

import { getConfiguration, getGitInfo } from 'chromatic/node';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { START_BUILD } from './constants';
import { runChromaticBuild } from './runChromaticBuild';
import { updateChromaticConfig } from './utils/updateChromaticConfig';

const VALID_PROJECT_ID = 'Project:6480e1b0042842f149cfd74c';
const OTHER_PROJECT_ID = 'Project:6480e1b0042842f149cfd74d';

const mocks = vi.hoisted(() => ({
  states: {} as Record<string, { value: any; listeners: ((value: any) => Promise<void>)[] }>,
  channelHandlers: {} as Record<string, (...args: any[]) => unknown>,
}));

vi.mock('chromatic/node', () => ({
  createLogger: vi.fn(() => ({})),
  getConfiguration: vi.fn(async () => ({})),
  getGitInfo: vi.fn(async () => ({ branch: 'main', commit: 'abc' })),
}));

vi.mock('storybook/internal/channels', () => ({}));
vi.mock('storybook/internal/core-server', () => ({
  experimental_getTestProviderStore: vi.fn(() => ({
    runWithState: vi.fn((callback: () => Promise<void>) => callback()),
    setState: vi.fn(),
  })),
}));
vi.mock('storybook/internal/telemetry', () => ({ telemetry: vi.fn() }));
vi.mock('storybook/internal/types', () => ({}));

vi.mock('./utils/SharedState', () => ({
  SharedState: {
    subscribe: vi.fn((key: string) => {
      const state = { value: undefined, listeners: [] as ((value: any) => Promise<void>)[] };
      mocks.states[key.split('/').pop()!] = state;
      return {
        get value() {
          return state.value;
        },
        set value(value) {
          state.value = value;
        },
        on: vi.fn((_event: string, listener: (value: any) => Promise<void>) => {
          state.listeners.push(listener);
        }),
        off: vi.fn(),
      };
    }),
  },
}));

vi.mock('./runChromaticBuild', () => ({ runChromaticBuild: vi.fn() }));
vi.mock('./utils/updateChromaticConfig', () => ({ updateChromaticConfig: vi.fn() }));
vi.mock('node:fs', () => ({ watch: vi.fn() }));
vi.mock('node:module', () => ({ createRequire: vi.fn(() => (path: string) => path) }));

async function startServerChannel(configFile?: string) {
  const { default: preset } = await import('./preset');
  const channel = {
    on: vi.fn((event: string, handler: (...args: any[]) => unknown) => {
      mocks.channelHandlers[event] = handler;
    }),
    emit: vi.fn(),
    off: vi.fn(),
  };
  await (preset as any).experimental_serverChannel(channel, {
    configDir: '.storybook',
    configFile,
    presets: { apply: vi.fn(async () => ({})) },
  });
}

async function setProjectInfo(value: { projectId?: string }) {
  await startServerChannel();
  await Promise.all(mocks.states.projectInfo.listeners.map((listener) => listener(value)));
}

beforeEach(() => {
  mocks.states = {};
  mocks.channelHandlers = {};
  vi.resetModules();
  vi.clearAllMocks();
  vi.mocked(getConfiguration).mockResolvedValue({} as any);
});

describe('preset project info handler', () => {
  it('writes a valid project ID to the config file', async () => {
    await setProjectInfo({ projectId: VALID_PROJECT_ID });

    expect(updateChromaticConfig).toHaveBeenCalledWith(
      'chromatic.config.json',
      expect.objectContaining({ projectId: VALID_PROJECT_ID })
    );
  });

  it('does not write an invalid project ID to the config file', async () => {
    await setProjectInfo({ projectId: '"; malicious' });

    expect(updateChromaticConfig).not.toHaveBeenCalled();
  });

  it('keeps the linked project ID when a client sets another one', async () => {
    vi.mocked(getConfiguration).mockResolvedValue({ projectId: VALID_PROJECT_ID } as any);

    await setProjectInfo({ projectId: OTHER_PROJECT_ID });

    expect(updateChromaticConfig).not.toHaveBeenCalled();
    expect(mocks.states.projectInfo.value.projectId).toBe(VALID_PROJECT_ID);
  });

  it('runs builds for the linked project, not the one in shared state', async () => {
    vi.mocked(getConfiguration).mockResolvedValue({ projectId: VALID_PROJECT_ID } as any);
    await startServerChannel();
    mocks.states.projectInfo.value = { projectId: OTHER_PROJECT_ID };

    await mocks.channelHandlers[START_BUILD]({ accessToken: 'token' });

    expect(runChromaticBuild).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ projectId: VALID_PROJECT_ID, userToken: 'token' })
    );
  });
});

describe('preset git info state', () => {
  it('shares only the git fields the manager uses', async () => {
    vi.mocked(getGitInfo).mockResolvedValue({
      slug: 'chromaui/example',
      branch: 'main',
      commit: 'abc',
      committedAt: 1,
      committerEmail: 'committer@example.com',
      committerName: 'Committer',
      uncommittedHash: '',
      userEmail: 'developer@example.com',
      userEmailHash: 'hash',
      repositoryRootDir: '/Users/developer/project',
      cloneDepth: 'full',
      cloneFilter: 'full',
    });

    await startServerChannel();

    await vi.waitFor(() => expect(mocks.states.gitInfo.value).toBeDefined());
    expect(mocks.states.gitInfo.value).toEqual({
      slug: 'chromaui/example',
      branch: 'main',
      commit: 'abc',
      committedAt: 1,
      uncommittedHash: '',
      userEmailHash: 'hash',
    });
  });
});

describe('preset config info state', () => {
  it.each(['chromatic.config.json', null])(
    'reloads the watched path when fs.watch reports %s',
    async (filename) => {
      const configFile = 'packages/ui/chromatic.config.json';
      vi.mocked(getConfiguration).mockResolvedValue({ configFile, projectId: VALID_PROJECT_ID });

      await startServerChannel(configFile);
      await vi.waitFor(() =>
        expect(watch).toHaveBeenCalledWith('packages/ui', expect.any(Function))
      );
      const [, onChange] = vi.mocked(watch).mock.calls[0];
      vi.mocked(getConfiguration).mockClear();

      await onChange('change', filename);

      expect(getConfiguration).toHaveBeenCalledWith(configFile);
    }
  );

  it('keeps watching the directory after an atomic save and ignores sibling files', async () => {
    const configFile = 'packages/ui/chromatic.config.json';
    vi.mocked(getConfiguration).mockResolvedValue({ configFile, projectId: VALID_PROJECT_ID });

    await startServerChannel(configFile);
    await vi.waitFor(() => expect(watch).toHaveBeenCalledWith('packages/ui', expect.any(Function)));
    const [, onChange] = vi.mocked(watch).mock.calls[0];
    vi.mocked(getConfiguration).mockClear();

    await onChange('rename', 'chromatic.config.json.tmp');
    expect(getConfiguration).not.toHaveBeenCalled();
    await onChange('rename', 'chromatic.config.json');
    await onChange('change', 'chromatic.config.json');

    expect(getConfiguration).toHaveBeenCalledTimes(2);
    expect(getConfiguration).toHaveBeenLastCalledWith(configFile);
  });

  it('keeps the last config when a save briefly removes the file, then reloads it', async () => {
    const configFile = 'packages/ui/chromatic.config.json';
    const config = { configFile, projectId: VALID_PROJECT_ID, zip: false };
    vi.mocked(getConfiguration).mockResolvedValue(config);
    await startServerChannel(configFile);
    await vi.waitFor(() => expect(watch).toHaveBeenCalled());
    const [, onChange] = vi.mocked(watch).mock.calls[0];

    vi.mocked(getConfiguration).mockRejectedValueOnce(new Error('Missing file'));
    await onChange('rename', 'chromatic.config.json');
    expect(mocks.states.configInfo.value.configuration.zip).toBe(false);

    vi.mocked(getConfiguration).mockResolvedValueOnce({ ...config, zip: true });
    await onChange('rename', 'chromatic.config.json');
    expect(mocks.states.configInfo.value.configuration.zip).toBe(true);
  });

  it('does not share the project token from the config file', async () => {
    vi.mocked(getConfiguration).mockResolvedValue({
      projectId: VALID_PROJECT_ID,
      projectToken: 'chpt_secret',
    } as any);

    await startServerChannel();

    await vi.waitFor(() => expect(mocks.states.configInfo.value).toBeDefined());
    expect(mocks.states.configInfo.value.configuration).toEqual(
      expect.objectContaining({ projectId: VALID_PROJECT_ID, projectToken: '***' })
    );
    expect(JSON.stringify(mocks.states.configInfo.value)).not.toContain('chpt_secret');
  });
});
