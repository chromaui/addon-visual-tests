# @chromatic-com/storybook

## 5.6.2

### Patch Changes

- [#481](https://github.com/chromaui/addon-visual-tests/pull/481) [`09bbb2e`](https://github.com/chromaui/addon-visual-tests/commit/09bbb2e61c4ceef7f91bd6645a8f660a32f42907) Thanks [@valentinpalkovic](https://github.com/valentinpalkovic)! - Allow Storybook 11.2, 11.5, and 11.6 prereleases in the `storybook` peer dependency range.

## 5.6.1

### Patch Changes

- [#478](https://github.com/chromaui/addon-visual-tests/pull/478) [`0e52126`](https://github.com/chromaui/addon-visual-tests/commit/0e52126a79663f6c1479769d2eb1f2a1277c5774) Thanks [@valentinpalkovic](https://github.com/valentinpalkovic)! - Allow Storybook 11.1 prereleases in the `storybook` peer dependency range.

- [#472](https://github.com/chromaui/addon-visual-tests/pull/472) [`8134981`](https://github.com/chromaui/addon-visual-tests/commit/813498188174e69b2ea8baa181a45c31bce19aa2) Thanks [@ghengeveld](https://github.com/ghengeveld)! - Only show Storybook projects when selecting a project to link, hiding Playwright, Cypress and Vitest projects.

## v5.6.0 (Tue Oct 20 2026)

#### 🚀 Enhancement

- Replace UI components removed in Storybook 11 [#471](https://github.com/chromaui/addon-visual-tests/pull/471) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### 🐛 Bug Fix

- Bump chromatic to 18.12.1 [#469](https://github.com/chromaui/addon-visual-tests/pull/469) ([@codykaup](https://github.com/codykaup))

#### Authors: 3

- Cody Kaup ([@codykaup](https://github.com/codykaup))
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v5.5.1 (Mon Oct 12 2026)

#### 🐛 Bug Fix

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v5.5.0 (Mon Oct 12 2026)

#### 🚀 Enhancement

- Respect Chromatic API rate limit headers [#462](https://github.com/chromaui/addon-visual-tests/pull/462) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Bump browserslist from 4.27.0 to 4.28.8 in the npm_and_yarn group across 1 directory [#454](https://github.com/chromaui/addon-visual-tests/pull/454) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@ghengeveld](https://github.com/ghengeveld) [@chromatic-release](https://github.com/chromatic-release))
- Support the clickable highlight menu item API [#463](https://github.com/chromaui/addon-visual-tests/pull/463) ([@Sidnioulz](https://github.com/Sidnioulz))

#### Authors: 4

- [@chromatic-release](https://github.com/chromatic-release)
- [@dependabot[bot]](https://github.com/dependabot[bot])
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Steve Dodier-Lazaro ([@Sidnioulz](https://github.com/Sidnioulz))

---

## v5.4.0 (Thu Oct 01 2026)

#### 🚀 Enhancement

- Add Accept for ignored tests and Unquarantine for quarantined tests [#457](https://github.com/chromaui/addon-visual-tests/pull/457) ([@ghengeveld](https://github.com/ghengeveld))
- Show `Ignored`, `Auto-ignored`, `Quarantined` and `Unstable` badges [#456](https://github.com/chromaui/addon-visual-tests/pull/456) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Link to the quarantine dashboard from the actions menu [#460](https://github.com/chromaui/addon-visual-tests/pull/460) ([@ghengeveld](https://github.com/ghengeveld))
- Hide Run tests when snapshot review actions already occupy that slot [#459](https://github.com/chromaui/addon-visual-tests/pull/459) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v5.3.1 (Wed Sep 02 2026)

#### 🐛 Bug Fix

- Broaden version-range for storybook peerDependency to include 11.0.0-0 [#453](https://github.com/chromaui/addon-visual-tests/pull/453) ([@JReinhold](https://github.com/JReinhold))
- Restore sidebar status icons for large Storybooks [#452](https://github.com/chromaui/addon-visual-tests/pull/452) ([@ghengeveld](https://github.com/ghengeveld))
- Load chromatic/node lazily so preset registration stays cheap [#451](https://github.com/chromaui/addon-visual-tests/pull/451) ([@kasperpeulen](https://github.com/kasperpeulen))

#### Authors: 3

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Jeppe Reinhold ([@JReinhold](https://github.com/JReinhold))
- Kasper Peulen ([@kasperpeulen](https://github.com/kasperpeulen))

---

## v5.3.0 (Thu Aug 06 2026)

#### 🚀 Enhancement

- Merge pull request #440 from chromaui/ghengeveld/api-54-validate-project-id [#440](https://github.com/chromaui/addon-visual-tests/pull/440) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Pin actions/checkout to commit SHA [#450](https://github.com/chromaui/addon-visual-tests/pull/450) ([@ghengeveld](https://github.com/ghengeveld))
- Track share funnel actions [#443](https://github.com/chromaui/addon-visual-tests/pull/443) ([@shilman](https://github.com/shilman) [@ghengeveld](https://github.com/ghengeveld))
- Add action telemetry to onboarding funnel [#442](https://github.com/chromaui/addon-visual-tests/pull/442) ([@shilman](https://github.com/shilman) [@ndelangen](https://github.com/ndelangen) [@ghengeveld](https://github.com/ghengeveld))
- Bump the npm_and_yarn group across 1 directory with 17 updates [#448](https://github.com/chromaui/addon-visual-tests/pull/448) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@ndelangen](https://github.com/ndelangen))
- Bump the npm_and_yarn group across 1 directory with 14 updates [#433](https://github.com/chromaui/addon-visual-tests/pull/433) ([@ndelangen](https://github.com/ndelangen) [@dependabot[bot]](https://github.com/dependabot[bot]))
- Fix premature GitError while git info loads [#447](https://github.com/chromaui/addon-visual-tests/pull/447) ([@shilman](https://github.com/shilman) [@ndelangen](https://github.com/ndelangen))
- Upgrade repo to Storybook 10.5 [#441](https://github.com/chromaui/addon-visual-tests/pull/441) ([@shilman](https://github.com/shilman) [@ndelangen](https://github.com/ndelangen))
- Merge pull request #439 from chromaui/steven/upgrade-chromatic-version [#439](https://github.com/chromaui/addon-visual-tests/pull/439) ([@ghengeveld](https://github.com/ghengeveld))
- Render DPR 2 snapshots at the correct display size [#438](https://github.com/chromaui/addon-visual-tests/pull/438) ([@ghengeveld](https://github.com/ghengeveld))
- Add view telemetry for top-of-funnel share screens [#437](https://github.com/chromaui/addon-visual-tests/pull/437) ([@shilman](https://github.com/shilman))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Michael Shilman ([@shilman](https://github.com/shilman))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Steven Kitterman ([@skitterm](https://github.com/skitterm))

---

## v5.2.1 (Thu May 14 2026)

#### 🐛 Bug Fix

- Widen peer-dependency range for storybook [#434](https://github.com/chromaui/addon-visual-tests/pull/434) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### Authors: 1

- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v5.2.0 (Thu May 14 2026)

#### 🚀 Enhancement

- Add missing `ChromaticTypes` export to support composite mode [#410](https://github.com/chromaui/addon-visual-tests/pull/410) ([@jdpnielsen](https://github.com/jdpnielsen) [@ghengeveld](https://github.com/ghengeveld))
- Add Share tool to quickly publish a Storybook [#418](https://github.com/chromaui/addon-visual-tests/pull/418) ([@valentinpalkovic](https://github.com/valentinpalkovic) [@ghengeveld](https://github.com/ghengeveld) [@kylegach](https://github.com/kylegach))
- Add refresh-token auth flow and harden HTML injection paths [#425](https://github.com/chromaui/addon-visual-tests/pull/425) ([@ghengeveld](https://github.com/ghengeveld) [@valentinpalkovic](https://github.com/valentinpalkovic))
- Replace `device_code` OAuth flow with `authorization_code` flow [#424](https://github.com/chromaui/addon-visual-tests/pull/424) ([@ghengeveld](https://github.com/ghengeveld) [@valentinpalkovic](https://github.com/valentinpalkovic))

#### 🐛 Bug Fix

- Refresh auth preemptively before token expiry [#431](https://github.com/chromaui/addon-visual-tests/pull/431) ([@ghengeveld](https://github.com/ghengeveld))
- Merge remote-tracking branch 'origin/valentin/viral-sharing-2' into valentin/viral-sharing-2 [#429](https://github.com/chromaui/addon-visual-tests/pull/429) ([@valentinpalkovic](https://github.com/valentinpalkovic))
- Consolidate auth state into a single AuthStore [#430](https://github.com/chromaui/addon-visual-tests/pull/430) ([@valentinpalkovic](https://github.com/valentinpalkovic))
- Show share expiry based on `daysToExpire` from CLI [#428](https://github.com/chromaui/addon-visual-tests/pull/428) ([@ghengeveld](https://github.com/ghengeveld) [@valentinpalkovic](https://github.com/valentinpalkovic))
- Fix OAuth authorization_code flow [#427](https://github.com/chromaui/addon-visual-tests/pull/427) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 5

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Joshua Daniel Pratt Nielsen ([@jdpnielsen](https://github.com/jdpnielsen))
- Kyle Gach ([@kylegach](https://github.com/kylegach))
- Piotr Wysocki ([@piwysocki](https://github.com/piwysocki))
- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v5.1.2 (Mon Apr 13 2026)

#### 🐛 Bug Fix

- Sidebar: add clear() to test provider to clear visual test statuses [#421](https://github.com/chromaui/addon-visual-tests/pull/421) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### Authors: 1

- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v5.1.1 (Thu Mar 26 2026)

#### 🐛 Bug Fix

- Fix preview errors [#416](https://github.com/chromaui/addon-visual-tests/pull/416) ([@JReinhold](https://github.com/JReinhold))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Jeppe Reinhold ([@JReinhold](https://github.com/JReinhold))

---

## v5.1.0 (Wed Mar 25 2026)

#### 🚀 Enhancement

- Add tool to highlight ignored elements [#411](https://github.com/chromaui/addon-visual-tests/pull/411) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v5.0.2 (Thu Mar 19 2026)

#### 🐛 Bug Fix

- chore: Allow 10.4 prerelease peers [#412](https://github.com/chromaui/addon-visual-tests/pull/412) ([@Sidnioulz](https://github.com/Sidnioulz))

#### Authors: 2

- Steve Dodier-Lazaro ([@Sidnioulz](https://github.com/Sidnioulz))
- Yann Braga ([@yannbf](https://github.com/yannbf))

---

## v5.0.1 (Mon Feb 09 2026)

#### 🐛 Bug Fix

- feat: Add CSF Next compatibility for definePreview addons pattern [#404](https://github.com/chromaui/addon-visual-tests/pull/404) ([@jthrilly](https://github.com/jthrilly) [@valentinpalkovic](https://github.com/valentinpalkovic))
- upgrade storybook to latest [#406](https://github.com/chromaui/addon-visual-tests/pull/406) ([@ndelangen](https://github.com/ndelangen))
- Main > Next sync [#407](https://github.com/chromaui/addon-visual-tests/pull/407) ([@ndelangen](https://github.com/ndelangen) [@chromatic-support](https://github.com/chromatic-support) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 5

- [@chromatic-support](https://github.com/chromatic-support)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Joshua Melville ([@jthrilly](https://github.com/jthrilly))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v5.0.0 (Tue Jan 13 2026)

#### 💥 Breaking Change

- Upgrade to Storybook 10.1 [#396](https://github.com/chromaui/addon-visual-tests/pull/396) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Update npm version and add pull-requests permission for trusted publishing [#403](https://github.com/chromaui/addon-visual-tests/pull/403) ([@ghengeveld](https://github.com/ghengeveld))
- Update release workflow to use npm trusted publishing [#402](https://github.com/chromaui/addon-visual-tests/pull/402) ([@ghengeveld](https://github.com/ghengeveld))
- Fix: Update broken and outdated links in the addon [#397](https://github.com/chromaui/addon-visual-tests/pull/397) ([@jonniebigodes](https://github.com/jonniebigodes))

#### Authors: 2

- [@jonniebigodes](https://github.com/jonniebigodes)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v4.1.3 (Mon Nov 17 2025)

#### 🐛 Bug Fix

- Upgrade `chromatic` to v13.3.3 [#394](https://github.com/chromaui/addon-visual-tests/pull/394) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v4.1.2 (Wed Oct 29 2025)

#### 🐛 Bug Fix

- Broaden version-range for storybook peerDependency to include 10.1.0-0 [#392](https://github.com/chromaui/addon-visual-tests/pull/392) ([@ndelangen](https://github.com/ndelangen))
- Main [#391](https://github.com/chromaui/addon-visual-tests/pull/391) ([@ndelangen](https://github.com/ndelangen) [@chromatic-support](https://github.com/chromatic-support))

#### Authors: 2

- [@chromatic-support](https://github.com/chromatic-support)
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v4.1.1 (Wed Aug 20 2025)

#### 🐛 Bug Fix

- Broaden version-range for storybook peerDependency [#389](https://github.com/chromaui/addon-visual-tests/pull/389) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v4.1.0 (Fri Aug 01 2025)

#### 🚀 Enhancement

- Support disabling ChannelFetch using `--debug` flag [#378](https://github.com/chromaui/addon-visual-tests/pull/378) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Chore: Fix package.json [#385](https://github.com/chromaui/addon-visual-tests/pull/385) ([@yannbf](https://github.com/yannbf))
- Add support for Storybook 9.2 [#384](https://github.com/chromaui/addon-visual-tests/pull/384) ([@yannbf](https://github.com/yannbf))
- Update GraphQL schema and handle `ComparisonResult.SKIPPED` value [#379](https://github.com/chromaui/addon-visual-tests/pull/379) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Yann Braga ([@yannbf](https://github.com/yannbf))

---

## v4.0.1 (Fri Jun 20 2025)

#### ⚠️ Pushed to `main`

- Merge branch '3.2.7' ([@ghengeveld](https://github.com/ghengeveld))
- Update GraphQL schema and handle ComparisonResult.SKIPPED value ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v3.2.7 (Fri Jun 20 2025)

#### 🐛 Bug Fix

- Update GraphQL schema and handle `ComparisonResult.SKIPPED` value ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v4.0.0 (Wed May 28 2025)

#### 💥 Breaking Change

- Remove @storybook/addon-blocks [#368](https://github.com/chromaui/addon-visual-tests/pull/368) ([@valentinpalkovic](https://github.com/valentinpalkovic) [@ghengeveld](https://github.com/ghengeveld))
- Migrate to new test provider API [#367](https://github.com/chromaui/addon-visual-tests/pull/367) ([@JReinhold](https://github.com/JReinhold) [@ghengeveld](https://github.com/ghengeveld))
- Change to Storybook 9.0.0 (+alpha) compatibility [#355](https://github.com/chromaui/addon-visual-tests/pull/355) ([@ndelangen](https://github.com/ndelangen))

#### 🚀 Enhancement

- Handle missing git user.email config [#375](https://github.com/chromaui/addon-visual-tests/pull/375) ([@ghengeveld](https://github.com/ghengeveld))
- Update onboarding flow with animation and better error handling [#374](https://github.com/chromaui/addon-visual-tests/pull/374) ([@ghengeveld](https://github.com/ghengeveld))
- Upgrade to Storybook 9 alpha [#358](https://github.com/chromaui/addon-visual-tests/pull/358) ([@ndelangen](https://github.com/ndelangen))

#### 🐛 Bug Fix

- Upgrade `chromatic` to v12.0.0 [#376](https://github.com/chromaui/addon-visual-tests/pull/376) ([@ghengeveld](https://github.com/ghengeveld))
- Onboarding: Fix Git initialization problem [#371](https://github.com/chromaui/addon-visual-tests/pull/371) ([@ghengeveld](https://github.com/ghengeveld))
- Onboarding: Replace `react-confetti` with `@neoconfetti/react` [#372](https://github.com/chromaui/addon-visual-tests/pull/372) ([@ghengeveld](https://github.com/ghengeveld))
- Only run tests when possible [#370](https://github.com/chromaui/addon-visual-tests/pull/370) ([@yannbf](https://github.com/yannbf))
- Fix: Clear testing status on logout [#369](https://github.com/chromaui/addon-visual-tests/pull/369) ([@yannbf](https://github.com/yannbf))
- Use new Status API from SB 9 [#359](https://github.com/chromaui/addon-visual-tests/pull/359) ([@ndelangen](https://github.com/ndelangen) [@JReinhold](https://github.com/JReinhold) [@ghengeveld](https://github.com/ghengeveld))
- Update usages to match Storybook 9.0.0-alpha.4 [#364](https://github.com/chromaui/addon-visual-tests/pull/364) ([@JReinhold](https://github.com/JReinhold))
- Refactor imports to use storybook public API [#361](https://github.com/chromaui/addon-visual-tests/pull/361) ([@ndelangen](https://github.com/ndelangen))
- Formatting [#362](https://github.com/chromaui/addon-visual-tests/pull/362) ([@ghengeveld](https://github.com/ghengeveld) [@JReinhold](https://github.com/JReinhold))
- Fix GraphQL codegen setup [#360](https://github.com/chromaui/addon-visual-tests/pull/360) ([@ghengeveld](https://github.com/ghengeveld))
- Add Storybook prerelease version compatibility [#356](https://github.com/chromaui/addon-visual-tests/pull/356) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 5

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Jeppe Reinhold ([@JReinhold](https://github.com/JReinhold))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))
- Yann Braga ([@yannbf](https://github.com/yannbf))

---

## v3.2.6 (Fri Mar 14 2025)

#### 🐛 Bug Fix

- Fix SSO url [#363](https://github.com/chromaui/addon-visual-tests/pull/363) ([@kasperpeulen](https://github.com/kasperpeulen))

#### Authors: 1

- Kasper Peulen ([@kasperpeulen](https://github.com/kasperpeulen))

---

## v3.2.4 (Wed Feb 26 2025)

#### 🐛 Bug Fix

- Debug release [#357](https://github.com/chromaui/addon-visual-tests/pull/357) ([@kasperpeulen](https://github.com/kasperpeulen))
- Remove the connection timeout notification [#351](https://github.com/chromaui/addon-visual-tests/pull/351) ([@valentinpalkovic](https://github.com/valentinpalkovic))
- Set up Codecov [#350](https://github.com/chromaui/addon-visual-tests/pull/350) ([@paulelliott](https://github.com/paulelliott))

#### Authors: 3

- Kasper Peulen ([@kasperpeulen](https://github.com/kasperpeulen))
- Paul Elliott ([@paulelliott](https://github.com/paulelliott))
- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v3.2.3 (Thu Dec 19 2024)

#### 🐛 Bug Fix

- Fix reading `status` of `undefined` in urql's `didAuthError` handler [#349](https://github.com/chromaui/addon-visual-tests/pull/349) ([@ghengeveld](https://github.com/ghengeveld))
- Add steps to link for local testing [#347](https://github.com/chromaui/addon-visual-tests/pull/347) ([@codykaup](https://github.com/codykaup))

#### Authors: 2

- Cody Kaup ([@codykaup](https://github.com/codykaup))
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v3.2.2 (Thu Oct 31 2024)

#### 🐛 Bug Fix

- Fix dependencies to support Storybook >=`8.2.0` explicitly [#346](https://github.com/chromaui/addon-visual-tests/pull/346) ([@JReinhold](https://github.com/JReinhold))

#### Authors: 1

- Jeppe Reinhold ([@JReinhold](https://github.com/JReinhold))

---

## v3.2.1 (Wed Oct 30 2024)

#### 🐛 Bug Fix

- Prevent running tests from Testing Module while there's a warning [#345](https://github.com/chromaui/addon-visual-tests/pull/345) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v3.2.0 (Mon Oct 28 2024)

#### 🚀 Enhancement

- Allow any version of Storybook in `peerDependencies` [#344](https://github.com/chromaui/addon-visual-tests/pull/344) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v3.1.0 (Thu Oct 24 2024)

#### 🚀 Enhancement

- Add a prefix to log messages [#343](https://github.com/chromaui/addon-visual-tests/pull/343) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Send Slack notification when new version is released on npm [#339](https://github.com/chromaui/addon-visual-tests/pull/339) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v3.0.0 (Wed Oct 23 2024)

#### 💥 Breaking Change

- **Require Storybook 8.2.0 or newer**
- Use new Test Provider API instead of SidebarTop and SidebarBottom [#342](https://github.com/chromaui/addon-visual-tests/pull/342) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v2.0.2 (Thu Sep 12 2024)

#### 🐛 Bug Fix

- Chore: Adjust Chromatic documentation links [#336](https://github.com/chromaui/addon-visual-tests/pull/336) ([@jonniebigodes](https://github.com/jonniebigodes))

#### Authors: 1

- [@jonniebigodes](https://github.com/jonniebigodes)

---

## v2.0.1 (Wed Sep 11 2024)

#### 🐛 Bug Fix

- Revert "Align with Storybook 8.2 core package layout" [#338](https://github.com/chromaui/addon-visual-tests/pull/338) ([@yannbf](https://github.com/yannbf))

#### Authors: 1

- Yann Braga ([@yannbf](https://github.com/yannbf))

---

## v2.0.0 (Mon Sep 09 2024)

#### 💥 Breaking Change

- Align with Storybook 8.2 core package layout [#330](https://github.com/chromaui/addon-visual-tests/pull/330) ([@ndelangen](https://github.com/ndelangen) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v1.9.0 (Fri Sep 06 2024)

#### 🚀 Enhancement

- Relay client-side fetch requests to the server using the Storybook channel API [#331](https://github.com/chromaui/addon-visual-tests/pull/331) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.8.0 (Thu Aug 29 2024)

#### 🚀 Enhancement

- Add `paramKey: "chromatic"` to allow disabling the VTA panel through story parameters [#334](https://github.com/chromaui/addon-visual-tests/pull/334) ([@mellm0](https://github.com/mellm0))

#### Authors: 1

- Mell ([@mellm0](https://github.com/mellm0))

---

## v1.7.0 (Tue Aug 20 2024)

#### 🚀 Enhancement

- Update story status reporting for Storybook 8.3 and use new `SET_FILTER` event [#332](https://github.com/chromaui/addon-visual-tests/pull/332) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.6.1 (Thu Jul 04 2024)

#### 🐛 Bug Fix

- Fix closing multiple notifications of the same type [#329](https://github.com/chromaui/addon-visual-tests/pull/329) ([@ghengeveld](https://github.com/ghengeveld))
- Add backport releases to changelog [#327](https://github.com/chromaui/addon-visual-tests/pull/327) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.6.0 (Fri Jun 28 2024)

#### 🚀 Enhancement

- Ignore `storybookBuildDir` property for VTA builds [#324](https://github.com/chromaui/addon-visual-tests/pull/324) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Replace API polling with browser-native "online" status check [#326](https://github.com/chromaui/addon-visual-tests/pull/326) ([@ghengeveld](https://github.com/ghengeveld))
- Add stories for `SidebarBottom` [#314](https://github.com/chromaui/addon-visual-tests/pull/314) ([@ghengeveld](https://github.com/ghengeveld))
- Use modern Yarn and run on port 6004 [#325](https://github.com/chromaui/addon-visual-tests/pull/325) ([@ghengeveld](https://github.com/ghengeveld))
- Upgrade some deprecated uses of `@storybook/components` [#316](https://github.com/chromaui/addon-visual-tests/pull/316) ([@ghengeveld](https://github.com/ghengeveld))
- Disallow stopping build after upload step [#317](https://github.com/chromaui/addon-visual-tests/pull/317) ([@ghengeveld](https://github.com/ghengeveld))
- Don't auto-expand build eyebrow when canceling build [#315](https://github.com/chromaui/addon-visual-tests/pull/315) ([@ghengeveld](https://github.com/ghengeveld))
- Add stories for `TooltipMenu` component [#313](https://github.com/chromaui/addon-visual-tests/pull/313) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.5.1 (Fri Jun 28 2024)

#### 🐛 Bug Fix

- Replace API polling with browser-native "online" status check [#326](https://github.com/chromaui/addon-visual-tests/pull/326) ([@ghengeveld](https://github.com/ghengeveld))

## v1.4.1 (Fri Jun 28 2024)

#### 🐛 Bug Fix

- Replace API polling with browser-native "online" status check [#326](https://github.com/chromaui/addon-visual-tests/pull/326) ([@ghengeveld](https://github.com/ghengeveld))

## v1.5.0 (Tue May 28 2024)

#### 🚀 Enhancement

- Show spinner while snapshot image is loading [#309](https://github.com/chromaui/addon-visual-tests/pull/309) ([@ghengeveld](https://github.com/ghengeveld))
- Show Errors filter in sidebar when there's component errors [#308](https://github.com/chromaui/addon-visual-tests/pull/308) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Upgrade Chromatic CLI to v11.4.0 to fix baseline behavior with TurboSnap [#311](https://github.com/chromaui/addon-visual-tests/pull/311) ([@ghengeveld](https://github.com/ghengeveld))
- Ensure VTA panel opens when clicking run tests button in warning state [#310](https://github.com/chromaui/addon-visual-tests/pull/310) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.4.0 (Wed May 15 2024)

#### 🚀 Enhancement

- Suggest enabling TurboSnap and use all suggestions in generated config file [#306](https://github.com/chromaui/addon-visual-tests/pull/306) ([@ghengeveld](https://github.com/ghengeveld))
- Show "Visual Tests disabled" screen when `uiTests` feature is disabled [#304](https://github.com/chromaui/addon-visual-tests/pull/304) ([@ghengeveld](https://github.com/ghengeveld))
- Poll for API connection and show notification when it fails [#303](https://github.com/chromaui/addon-visual-tests/pull/303) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Hide refs (composed Storybooks) while guided tour is active [#307](https://github.com/chromaui/addon-visual-tests/pull/307) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.3.5 (Fri May 10 2024)

#### 🐛 Bug Fix

- Upgrade Chromatic CLI to v11.3.2 [#302](https://github.com/chromaui/addon-visual-tests/pull/302) ([@ghengeveld](https://github.com/ghengeveld))
- Support builds from (supposed) forked repository or monorepo setup [#299](https://github.com/chromaui/addon-visual-tests/pull/299) ([@ghengeveld](https://github.com/ghengeveld))
- Show message when snapshotting is disabled for story [#300](https://github.com/chromaui/addon-visual-tests/pull/300) ([@ghengeveld](https://github.com/ghengeveld))
- Fix spin animation on build progress eyebrow [#298](https://github.com/chromaui/addon-visual-tests/pull/298) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.3.4 (Tue May 07 2024)

#### 🐛 Bug Fix

- Upgrade Chromatic CLI dependency [#297](https://github.com/chromaui/addon-visual-tests/pull/297) ([@ghengeveld](https://github.com/ghengeveld))
- Update dev config to load `preset.ts` rather than `index.ts` [#296](https://github.com/chromaui/addon-visual-tests/pull/296) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.3.3 (Mon Apr 15 2024)

#### 🐛 Bug Fix

- Fix bundling strategy of tsup [#289](https://github.com/chromaui/addon-visual-tests/pull/289) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### Authors: 1

- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v1.3.2 (Tue Apr 09 2024)

#### 🐛 Bug Fix

- Refactor and add telemetry to onboarding screens [#287](https://github.com/chromaui/addon-visual-tests/pull/287) ([@ghengeveld](https://github.com/ghengeveld))
- Upgrade to latest stable Storybook version (8.0.6) [#286](https://github.com/chromaui/addon-visual-tests/pull/286) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.3.1 (Fri Apr 05 2024)

#### 🐛 Bug Fix

- Deeply reset the build progress when starting a new build [#284](https://github.com/chromaui/addon-visual-tests/pull/284) ([@ghengeveld](https://github.com/ghengeveld))
- Fix white background on snapshot image thumbnail with transparent `backgroundColor` [#283](https://github.com/chromaui/addon-visual-tests/pull/283) ([@ghengeveld](https://github.com/ghengeveld))
- Tweak messaging for snapshotting new story [#285](https://github.com/chromaui/addon-visual-tests/pull/285) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.3.0 (Thu Apr 04 2024)

#### 🚀 Enhancement

- Open addon panel when notification is clicked, and pass new `duration` option [#281](https://github.com/chromaui/addon-visual-tests/pull/281) ([@ghengeveld](https://github.com/ghengeveld))
- Show error screen when account is suspended [#282](https://github.com/chromaui/addon-visual-tests/pull/282) ([@ghengeveld](https://github.com/ghengeveld))

#### 🐛 Bug Fix

- Save local state in `sessionStorage` or shared state [#274](https://github.com/chromaui/addon-visual-tests/pull/274) ([@ghengeveld](https://github.com/ghengeveld))
- Fix misbehaving in rendering when addon is not active [#272](https://github.com/chromaui/addon-visual-tests/pull/272) ([@yannbf](https://github.com/yannbf) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Yann Braga ([@yannbf](https://github.com/yannbf))

---

## v1.2.26 (Tue Apr 02 2024)

#### 🐛 Bug Fix

- Add link to Visual Tests webpage on Authentication screens [#276](https://github.com/chromaui/addon-visual-tests/pull/276) ([@ghengeveld](https://github.com/ghengeveld))
- Upgrade Chromatic CLI and pass `skipUpdateCheck: false` [#278](https://github.com/chromaui/addon-visual-tests/pull/278) ([@ghengeveld](https://github.com/ghengeveld))
- Update addon metadata [#227](https://github.com/chromaui/addon-visual-tests/pull/227) ([@kylegach](https://github.com/kylegach))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Kyle Gach ([@kylegach](https://github.com/kylegach))

---

## v1.2.25 (Wed Mar 20 2024)

#### 🐛 Bug Fix

- VTA: Fix tooltip spacing [#219](https://github.com/chromaui/addon-visual-tests/pull/219) ([@MichaelArestad](https://github.com/MichaelArestad))

#### Authors: 1

- Michael Arestad ([@MichaelArestad](https://github.com/MichaelArestad))

---

## v1.2.24 (Wed Mar 20 2024)

#### 🐛 Bug Fix

- Update guided tour tooltip to match Storybook [#226](https://github.com/chromaui/addon-visual-tests/pull/226) ([@MichaelArestad](https://github.com/MichaelArestad))
- Setup GitHub issue template [#224](https://github.com/chromaui/addon-visual-tests/pull/224) ([@ghengeveld](https://github.com/ghengeveld))
- Create `SECURITY.md` [#225](https://github.com/chromaui/addon-visual-tests/pull/225) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Michael Arestad ([@MichaelArestad](https://github.com/MichaelArestad))

---

## v1.2.23 (Mon Mar 18 2024)

#### 🐛 Bug Fix

- Fix dramatic layout bug during onboarding [#223](https://github.com/chromaui/addon-visual-tests/pull/223) ([@MichaelArestad](https://github.com/MichaelArestad))

#### Authors: 1

- Michael Arestad ([@MichaelArestad](https://github.com/MichaelArestad))

---

## v1.2.22 (Fri Mar 15 2024)

#### 🐛 Bug Fix

- Only use criteria to select mode when story first loads [#218](https://github.com/chromaui/addon-visual-tests/pull/218) ([@andrewortwein](https://github.com/andrewortwein) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Andrew Ortwein ([@andrewortwein](https://github.com/andrewortwein))
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.21 (Fri Mar 15 2024)

#### 🐛 Bug Fix

- Normalize `configDir` before comparing [#222](https://github.com/chromaui/addon-visual-tests/pull/222) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.20 (Thu Mar 14 2024)

#### 🐛 Bug Fix

- Don't show extra border when no config is available [#221](https://github.com/chromaui/addon-visual-tests/pull/221) ([@andrewortwein](https://github.com/andrewortwein))

#### Authors: 1

- Andrew Ortwein ([@andrewortwein](https://github.com/andrewortwein))

---

## v1.2.19 (Wed Mar 13 2024)

#### 🐛 Bug Fix

- Set Zip to true by default on config updates [#220](https://github.com/chromaui/addon-visual-tests/pull/220) ([@thafryer](https://github.com/thafryer))
- Fixed up ActionButton and the Mode/Browser selectors [#216](https://github.com/chromaui/addon-visual-tests/pull/216) ([@MichaelArestad](https://github.com/MichaelArestad))
- Update text style and use it more consistently [#217](https://github.com/chromaui/addon-visual-tests/pull/217) ([@ghengeveld](https://github.com/ghengeveld))
- Require PR labels before merging [#215](https://github.com/chromaui/addon-visual-tests/pull/215) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 3

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Jarel Fryer ([@thafryer](https://github.com/thafryer))
- Michael Arestad ([@MichaelArestad](https://github.com/MichaelArestad))

---

## v1.2.18 (Mon Mar 11 2024)

#### 🐛 Bug Fix

- Restyled the Config options and updated colors/fonts [#202](https://github.com/chromaui/addon-visual-tests/pull/202) ([@MichaelArestad](https://github.com/MichaelArestad))

#### Authors: 1

- Michael Arestad ([@MichaelArestad](https://github.com/MichaelArestad))

---

## v1.2.17 (Mon Mar 11 2024)

#### 🐛 Bug Fix

- Hide 'Skip' button on last step of onboarding [#214](https://github.com/chromaui/addon-visual-tests/pull/214) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.16 (Mon Mar 11 2024)

#### 🐛 Bug Fix

- Fix snapshot image opacity [#212](https://github.com/chromaui/addon-visual-tests/pull/212) ([@ghengeveld](https://github.com/ghengeveld))
- Avoid passing invalid attributes to `img` element [#213](https://github.com/chromaui/addon-visual-tests/pull/213) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.15 (Mon Mar 11 2024)

#### 🐛 Bug Fix

- Show shorter label on very small viewports [#211](https://github.com/chromaui/addon-visual-tests/pull/211) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.14 (Mon Mar 11 2024)

#### 🐛 Bug Fix

- Automatically clear notification when connection is restored [#210](https://github.com/chromaui/addon-visual-tests/pull/210) ([@ghengeveld](https://github.com/ghengeveld))
- Wrap all screens with ControlsProvider and ignore config warnings on Authentication screens [#209](https://github.com/chromaui/addon-visual-tests/pull/209) ([@ghengeveld](https://github.com/ghengeveld))
- Fix 'Rerun tests' button sizing [#208](https://github.com/chromaui/addon-visual-tests/pull/208) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.13 (Mon Mar 11 2024)

#### 🐛 Bug Fix

- Fix inlineGlow animation [#207](https://github.com/chromaui/addon-visual-tests/pull/207) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.12 (Fri Mar 08 2024)

#### 🐛 Bug Fix

- Preserve selected mode and/or browser, if possible, while navigating between stories [#203](https://github.com/chromaui/addon-visual-tests/pull/203) ([@andrewortwein](https://github.com/andrewortwein))

#### Authors: 1

- Andrew Ortwein ([@andrewortwein](https://github.com/andrewortwein))

---

## v1.2.11 (Fri Mar 08 2024)

#### 🐛 Bug Fix

- Show screen when there's no dev server [#205](https://github.com/chromaui/addon-visual-tests/pull/205) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.2.10 (Fri Mar 08 2024)

#### 🐛 Bug Fix

- Remove nested a from Project Picker [#204](https://github.com/chromaui/addon-visual-tests/pull/204) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.2.9 (Thu Mar 07 2024)

#### 🐛 Bug Fix

- Clear all notifications when starting guided tour [#200](https://github.com/chromaui/addon-visual-tests/pull/200) ([@ghengeveld](https://github.com/ghengeveld))
- Fix "run tests" button and other UI issues [#199](https://github.com/chromaui/addon-visual-tests/pull/199) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.8 (Thu Mar 07 2024)

#### 🐛 Bug Fix

- Show error when build is limited (account is out of snapshots) [#194](https://github.com/chromaui/addon-visual-tests/pull/194) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.7 (Wed Mar 06 2024)

#### 🐛 Bug Fix

- Ensure onboarding is triggered when query param is set [#198](https://github.com/chromaui/addon-visual-tests/pull/198) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.2.6 (Tue Mar 05 2024)

#### 🐛 Bug Fix

- Rerender Joyride when changing Storybook layout [#197](https://github.com/chromaui/addon-visual-tests/pull/197) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.5 (Tue Mar 05 2024)

#### 🐛 Bug Fix

- Prevent flashing wrong screen by increasing timeout [#195](https://github.com/chromaui/addon-visual-tests/pull/195) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.4 (Tue Mar 05 2024)

#### 🐛 Bug Fix

- Show notification when connection to server is lost [#196](https://github.com/chromaui/addon-visual-tests/pull/196) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.3 (Tue Mar 05 2024)

#### 🐛 Bug Fix

- Various fixes [#193](https://github.com/chromaui/addon-visual-tests/pull/193) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.2 (Mon Mar 04 2024)

#### 🐛 Bug Fix

- Use API to track when onboarding is completed or dismissed [#192](https://github.com/chromaui/addon-visual-tests/pull/192) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.2.1 (Tue Feb 27 2024)

#### 🐛 Bug Fix

- Resolve Git Info Check Regression [#190](https://github.com/chromaui/addon-visual-tests/pull/190) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.2.0 (Tue Feb 27 2024)

#### 🚀 Enhancement

- Display chromatic config and suggestion in UI panel [#176](https://github.com/chromaui/addon-visual-tests/pull/176) ([@ghengeveld](https://github.com/ghengeveld) [@thafryer](https://github.com/thafryer) [@chromatic-support](https://github.com/chromatic-support) [@andrewortwein](https://github.com/andrewortwein))

#### Authors: 4

- [@chromatic-support](https://github.com/chromatic-support)
- Andrew Ortwein ([@andrewortwein](https://github.com/andrewortwein))
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.1.12 (Tue Feb 27 2024)

#### 🐛 Bug Fix

- Align changed story count in notification and sidebar [#189](https://github.com/chromaui/addon-visual-tests/pull/189) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.1.11 (Mon Feb 26 2024)

#### 🐛 Bug Fix

- Minor copy changes and visual tweaks [#188](https://github.com/chromaui/addon-visual-tests/pull/188) ([@MichaelArestad](https://github.com/MichaelArestad))

#### Authors: 1

- Michael Arestad ([@MichaelArestad](https://github.com/MichaelArestad))

---

## v1.1.10 (Sat Feb 24 2024)

#### 🐛 Bug Fix

- Reset Diff Toggles for New Stories [#187](https://github.com/chromaui/addon-visual-tests/pull/187) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.1.9 (Fri Feb 16 2024)

#### 🐛 Bug Fix

- Track configuration file and suggest `storybookBaseDir` value [#175](https://github.com/chromaui/addon-visual-tests/pull/175) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.1.8 (Wed Feb 14 2024)

#### 🐛 Bug Fix

- Adjust UI to Support Dark Mode [#179](https://github.com/chromaui/addon-visual-tests/pull/179) ([@thafryer](https://github.com/thafryer) [@domyen](https://github.com/domyen))

#### Authors: 2

- Dominic Nguyen ([@domyen](https://github.com/domyen))
- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.1.7 (Tue Feb 13 2024)

#### 🐛 Bug Fix

- Only throw errors for Git messages after a Project ID has been set [#186](https://github.com/chromaui/addon-visual-tests/pull/186) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.1.6 (Sun Feb 11 2024)

#### 🐛 Bug Fix

- Pull screen container `Section` into `Screen` component [#185](https://github.com/chromaui/addon-visual-tests/pull/185) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.1.5 (Fri Feb 09 2024)

#### 🐛 Bug Fix

- Refactor UI architecture to avoid repetition [#184](https://github.com/chromaui/addon-visual-tests/pull/184) ([@ghengeveld](https://github.com/ghengeveld))

#### 📝 Documentation

- Docs: Minor Readme cleanup [#180](https://github.com/chromaui/addon-visual-tests/pull/180) ([@jonniebigodes](https://github.com/jonniebigodes))

#### Authors: 2

- [@jonniebigodes](https://github.com/jonniebigodes)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.1.4 (Thu Feb 08 2024)

#### 🐛 Bug Fix

- Fix kebab-case `box-shadow` to proper `boxShadow` [#181](https://github.com/chromaui/addon-visual-tests/pull/181) ([@JReinhold](https://github.com/JReinhold))

#### Authors: 1

- Jeppe Reinhold ([@JReinhold](https://github.com/JReinhold))

---

## v1.1.3 (Wed Feb 07 2024)

#### 🐛 Bug Fix

- Update Time Ago Shorthand Notation [#178](https://github.com/chromaui/addon-visual-tests/pull/178) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.1.2 (Wed Feb 07 2024)

#### 🐛 Bug Fix

- Adjust Status Visibility on Mode & Browser Selectors [#173](https://github.com/chromaui/addon-visual-tests/pull/173) ([@thafryer](https://github.com/thafryer))

#### 📝 Documentation

- Update README.md [#177](https://github.com/chromaui/addon-visual-tests/pull/177) ([@domyen](https://github.com/domyen))

#### Authors: 2

- Dominic Nguyen ([@domyen](https://github.com/domyen))
- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.1.1 (Tue Feb 06 2024)

#### 🐛 Bug Fix

- Remove @storybook/icons from externals [#174](https://github.com/chromaui/addon-visual-tests/pull/174) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.1.0 (Tue Feb 06 2024)

#### 🚀 Enhancement

- QA Fast Follows [#172](https://github.com/chromaui/addon-visual-tests/pull/172) ([@thafryer](https://github.com/thafryer))

#### Authors: 1

- Jarel Fryer ([@thafryer](https://github.com/thafryer))

---

## v1.0.4 (Fri Feb 02 2024)

#### 🐛 Bug Fix

- Various CSS and icon fixes [#168](https://github.com/chromaui/addon-visual-tests/pull/168) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v1.0.3 (Fri Feb 02 2024)

#### 🐛 Bug Fix

- Replace the design system with local source files [#171](https://github.com/chromaui/addon-visual-tests/pull/171) ([@yannbf](https://github.com/yannbf) [@kylegach](https://github.com/kylegach))

#### Authors: 2

- Kyle Gach ([@kylegach](https://github.com/kylegach))
- Yann Braga ([@yannbf](https://github.com/yannbf))

---

## v1.0.2 (Thu Feb 01 2024)

#### 🐛 Bug Fix

- Remove react as a peer dep [#167](https://github.com/chromaui/addon-visual-tests/pull/167) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v1.0.1 (Thu Feb 01 2024)

#### 🐛 Bug Fix

- Fix SB version duplication in dependencies [#166](https://github.com/chromaui/addon-visual-tests/pull/166) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v1.0.0 (Thu Feb 01 2024)

#### 💥 Breaking Change

- UI to uninstall addon [#165](https://github.com/chromaui/addon-visual-tests/pull/165) ([@tmeasday](https://github.com/tmeasday))
- UI to uninstall addon [#158](https://github.com/chromaui/addon-visual-tests/pull/158) ([@ghengeveld](https://github.com/ghengeveld) [@JonathanKolnik](https://github.com/JonathanKolnik))

#### 🚀 Enhancement

- Release 0.1.0 [#164](https://github.com/chromaui/addon-visual-tests/pull/164) ([@tmeasday](https://github.com/tmeasday))
- Visual Test Addon Onboarding behind query param [#144](https://github.com/chromaui/addon-visual-tests/pull/144) ([@weeksling](https://github.com/weeksling) [@ghengeveld](https://github.com/ghengeveld) [@thafryer](https://github.com/thafryer))

#### 🐛 Bug Fix

- Change addon name to `@chromatic-com/storybook` [#163](https://github.com/chromaui/addon-visual-tests/pull/163) ([@tmeasday](https://github.com/tmeasday))
- Rationalize SB deps [#159](https://github.com/chromaui/addon-visual-tests/pull/159) ([@tmeasday](https://github.com/tmeasday) [@thafryer](https://github.com/thafryer) [@ghengeveld](https://github.com/ghengeveld) [@JonathanKolnik](https://github.com/JonathanKolnik))
- Revert "UI to uninstall addon" [#160](https://github.com/chromaui/addon-visual-tests/pull/160) ([@JonathanKolnik](https://github.com/JonathanKolnik))
- Update vscode settings [#157](https://github.com/chromaui/addon-visual-tests/pull/157) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 5

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Jarel Fryer ([@thafryer](https://github.com/thafryer))
- Jono Kolnik ([@JonathanKolnik](https://github.com/JonathanKolnik))
- Matthew Weeks ([@weeksling](https://github.com/weeksling))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v1.1.0 (Thu Feb 01 2024)

#### 🚀 Enhancement

- Release 0.1.0 [#164](https://github.com/chromaui/addon-visual-tests/pull/164) ([@tmeasday](https://github.com/tmeasday))
- Visual Test Addon Onboarding behind query param [#144](https://github.com/chromaui/addon-visual-tests/pull/144) ([@weeksling](https://github.com/weeksling) [@ghengeveld](https://github.com/ghengeveld) [@thafryer](https://github.com/thafryer))

#### 🐛 Bug Fix

- Change addon name to `@chromatic-com/storybook` [#163](https://github.com/chromaui/addon-visual-tests/pull/163) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 4

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Jarel Fryer ([@thafryer](https://github.com/thafryer))
- Matthew Weeks ([@weeksling](https://github.com/weeksling))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.124 (Mon Dec 11 2023)

#### 🐛 Bug Fix

- Get CI green again. [#154](https://github.com/chromaui/addon-visual-tests/pull/154) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.123 (Mon Dec 11 2023)

#### ⚠️ Pushed to `main`

- Upgrade Storybook to 7.6.4 ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.122 (Thu Nov 30 2023)

#### 🐛 Bug Fix

- Sort modes by their theme toolbar order [#153](https://github.com/chromaui/addon-visual-tests/pull/153) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.121 (Thu Nov 30 2023)

#### 🐛 Bug Fix

- Override any configuration that might cause conflicts [#152](https://github.com/chromaui/addon-visual-tests/pull/152) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.120 (Wed Nov 22 2023)

#### 🐛 Bug Fix

- Some visual and performance tweaks [#150](https://github.com/chromaui/addon-visual-tests/pull/150) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.119 (Fri Nov 17 2023)

#### 🐛 Bug Fix

- Authenticate with Chromatic CLI using OAuth token rather than `projectToken` [#145](https://github.com/chromaui/addon-visual-tests/pull/145) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.118 (Fri Nov 17 2023)

#### 🐛 Bug Fix

- TestBuild: Add `SB_TESTBUILD` env-variable to switch on `--test` buildMode in storybook [#147](https://github.com/chromaui/addon-visual-tests/pull/147) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.117 (Fri Nov 17 2023)

#### 🐛 Bug Fix

- UI/UX adjustments and fixes [#148](https://github.com/chromaui/addon-visual-tests/pull/148) ([@ghengeveld](https://github.com/ghengeveld) info@ghengeveld.nl [@chromatic-support](https://github.com/chromatic-support))

#### Authors: 2

- [@chromatic-support](https://github.com/chromatic-support)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.116 (Mon Nov 13 2023)

#### 🐛 Bug Fix

- Refactor state management to useContext and useReducer [#138](https://github.com/chromaui/addon-visual-tests/pull/138) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.115 (Thu Nov 09 2023)

#### 🐛 Bug Fix

- Explain the `No Access` error and offer a way out [#146](https://github.com/chromaui/addon-visual-tests/pull/146) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.114 (Wed Nov 08 2023)

#### 🐛 Bug Fix

- Filter `lastBuildOnBranch` by `repositoryOwnerName` rather than `slug` [#142](https://github.com/chromaui/addon-visual-tests/pull/142) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.113 (Fri Nov 03 2023)

#### 🐛 Bug Fix

- Fix warnings in browser console [#141](https://github.com/chromaui/addon-visual-tests/pull/141) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.112 (Thu Nov 02 2023)

#### 🐛 Bug Fix

- Fix package exports [#140](https://github.com/chromaui/addon-visual-tests/pull/140) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.111 (Mon Oct 30 2023)

#### 🐛 Bug Fix

- Fix package configuration to be in line with tsup configuration [#137](https://github.com/chromaui/addon-visual-tests/pull/137) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.110 (Mon Oct 30 2023)

#### 🐛 Bug Fix

- Upgrade to MSW 2.0 [#136](https://github.com/chromaui/addon-visual-tests/pull/136) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.109 (Mon Oct 23 2023)

#### 🐛 Bug Fix

- Replace `useAddonState` hook implementation to fix state sync bug [#133](https://github.com/chromaui/addon-visual-tests/pull/133) ([@chromatic-support](https://github.com/chromatic-support) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- [@chromatic-support](https://github.com/chromatic-support)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.108 (Fri Oct 20 2023)

#### 🐛 Bug Fix

- Prevent stories from targeting production API and upgrade GraphQL & MSW [#135](https://github.com/chromaui/addon-visual-tests/pull/135) ([@ghengeveld](https://github.com/ghengeveld))
- Implement "No access" screen [#134](https://github.com/chromaui/addon-visual-tests/pull/134) ([@chromatic-support](https://github.com/chromatic-support) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- [@chromatic-support](https://github.com/chromatic-support)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.107 (Fri Oct 13 2023)

#### 🐛 Bug Fix

- Handle unexpected errors from the runChromaticBuild method (cli misconfigured, missing build commmand, etc) [#132](https://github.com/chromaui/addon-visual-tests/pull/132) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.106 (Fri Oct 13 2023)

#### 🐛 Bug Fix

- Refactor Visual Tests stories to more closely control selected story [#124](https://github.com/chromaui/addon-visual-tests/pull/124) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.105 (Tue Oct 10 2023)

#### 🐛 Bug Fix

- Allow build cancelation [#123](https://github.com/chromaui/addon-visual-tests/pull/123) ([@ghengeveld](https://github.com/ghengeveld) [@chromatic-support](https://github.com/chromatic-support))

#### Authors: 2

- [@chromatic-support](https://github.com/chromatic-support)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.104 (Tue Oct 10 2023)

#### 🐛 Bug Fix

- Fix z-index to prevent weird rendering bug with Storybook panel [#129](https://github.com/chromaui/addon-visual-tests/pull/129) ([@chromatic-support](https://github.com/chromatic-support) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- [@chromatic-support](https://github.com/chromatic-support)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.103 (Sun Oct 08 2023)

#### 🐛 Bug Fix

- Upgrade deprecated checkout@v2 to v3 [#128](https://github.com/chromaui/addon-visual-tests/pull/128) ([@chromatic-support](https://github.com/chromatic-support) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- [@chromatic-support](https://github.com/chromatic-support)
- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.102 (Thu Oct 05 2023)

#### 🐛 Bug Fix

- Refactor uses of `useDialog` to pass memoized callbacks [#125](https://github.com/chromaui/addon-visual-tests/pull/125) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.101 (Thu Oct 05 2023)

#### 🐛 Bug Fix

- fix docs link for visual test requirements [#127](https://github.com/chromaui/addon-visual-tests/pull/127) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.100 (Wed Oct 04 2023)

#### 🐛 Bug Fix

- git is required for visual test addon via chromatic cli [#126](https://github.com/chromaui/addon-visual-tests/pull/126) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.99 (Wed Oct 04 2023)

#### 🐛 Bug Fix

- Add a UI state for an error on the first build [#95](https://github.com/chromaui/addon-visual-tests/pull/95) ([@tmeasday](https://github.com/tmeasday) [@weeksling](https://github.com/weeksling))

#### Authors: 2

- Matthew Weeks ([@weeksling](https://github.com/weeksling))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.98 (Wed Sep 27 2023)

#### 🐛 Bug Fix

- Revert "Puzzle hunt, don't read 🙏 " [#122](https://github.com/chromaui/addon-visual-tests/pull/122) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.97 (Wed Sep 27 2023)

#### 🐛 Bug Fix

- Puzzle hunt, don't read 🙏 [#121](https://github.com/chromaui/addon-visual-tests/pull/121) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.96 (Tue Sep 26 2023)

#### 🐛 Bug Fix

- UI to indicate new story and tests (modes) [#101](https://github.com/chromaui/addon-visual-tests/pull/101) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.95 (Sat Sep 23 2023)

#### 🐛 Bug Fix

- When granting consent, immediately get access code rather than polling [#116](https://github.com/chromaui/addon-visual-tests/pull/116) ([@tmeasday](https://github.com/tmeasday) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.94 (Fri Sep 22 2023)

#### 🐛 Bug Fix

- Setup TurboSnap [#115](https://github.com/chromaui/addon-visual-tests/pull/115) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.93 (Fri Sep 22 2023)

#### 🐛 Bug Fix

- Clear the filter when removing the sidebar toggle button [#120](https://github.com/chromaui/addon-visual-tests/pull/120) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.92 (Thu Sep 21 2023)

#### 🐛 Bug Fix

- Bug: Remove the duplicated manager entry for storybook [#119](https://github.com/chromaui/addon-visual-tests/pull/119) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.91 (Thu Sep 21 2023)

#### 🐛 Bug Fix

- Show a loading state in between URQL states [#104](https://github.com/chromaui/addon-visual-tests/pull/104) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.90 (Thu Sep 21 2023)

#### 🐛 Bug Fix

- Show label even when there is only one mode [#118](https://github.com/chromaui/addon-visual-tests/pull/118) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.89 (Wed Sep 20 2023)

#### 🐛 Bug Fix

- Support actual modes rather than just viewports [#117](https://github.com/chromaui/addon-visual-tests/pull/117) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.88 (Wed Sep 20 2023)

#### 🐛 Bug Fix

- Clear access token on expiration or auth error [#105](https://github.com/chromaui/addon-visual-tests/pull/105) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.87 (Wed Sep 20 2023)

#### 🐛 Bug Fix

- Onboarding: Show auth screen when projectId is detected [#99](https://github.com/chromaui/addon-visual-tests/pull/99) ([@ndelangen](https://github.com/ndelangen) [@tmeasday](https://github.com/tmeasday))

#### Authors: 2

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.86 (Wed Sep 20 2023)

#### 🐛 Bug Fix

- Send user back to oauth flow after login [#100](https://github.com/chromaui/addon-visual-tests/pull/100) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.85 (Wed Sep 20 2023)

#### 🐛 Bug Fix

- Setup modes for Chromatic [#114](https://github.com/chromaui/addon-visual-tests/pull/114) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.84 (Tue Sep 19 2023)

#### 🐛 Bug Fix

- Open dialog to allow creating a new project [#91](https://github.com/chromaui/addon-visual-tests/pull/91) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.83 (Tue Sep 19 2023)

#### 🐛 Bug Fix

- Implement horizontal panel layout [#109](https://github.com/chromaui/addon-visual-tests/pull/109) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.82 (Tue Sep 19 2023)

#### 🐛 Bug Fix

- Filter out the local build and selected builds if they are from a previous branch [#111](https://github.com/chromaui/addon-visual-tests/pull/111) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.81 (Tue Sep 19 2023)

#### 🐛 Bug Fix

- Restore the chromatic dependency to `latest` [#113](https://github.com/chromaui/addon-visual-tests/pull/113) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.80 (Mon Sep 18 2023)

#### 🐛 Bug Fix

- Show "1 change accepted" [#103](https://github.com/chromaui/addon-visual-tests/pull/103) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.79 (Mon Sep 18 2023)

#### 🐛 Bug Fix

- Turn on strict types (!) [#110](https://github.com/chromaui/addon-visual-tests/pull/110) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.78 (Mon Sep 18 2023)

#### 🐛 Bug Fix

- Retrieve signed `captureImage` / `diffImage` URLs [#108](https://github.com/chromaui/addon-visual-tests/pull/108) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.77 (Sat Sep 16 2023)

#### 🐛 Bug Fix

- Show build progress on 'no build' screen [#107](https://github.com/chromaui/addon-visual-tests/pull/107) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.76 (Sat Sep 16 2023)

#### 🐛 Bug Fix

- Dependencies: Upgrade storybook to latest patch [#106](https://github.com/chromaui/addon-visual-tests/pull/106) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.75 (Fri Sep 15 2023)

#### 🐛 Bug Fix

- Rename variables [#102](https://github.com/chromaui/addon-visual-tests/pull/102) ([@tmeasday](https://github.com/tmeasday) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.74 (Fri Sep 15 2023)

#### 🐛 Bug Fix

- Keep the "create first build" UI right up until the running build has captured this story [#89](https://github.com/chromaui/addon-visual-tests/pull/89) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.73 (Thu Sep 14 2023)

#### 🐛 Bug Fix

- Show eyebrow and lock review button when user has no `REVIEWER` permission [#97](https://github.com/chromaui/addon-visual-tests/pull/97) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.72 (Thu Sep 14 2023)

#### 🐛 Bug Fix

- fix: hide tooltip menu on click [#92](https://github.com/chromaui/addon-visual-tests/pull/92) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.71 (Thu Sep 14 2023)

#### 🐛 Bug Fix

- UI: Add icons in BrowserSelector list [#96](https://github.com/chromaui/addon-visual-tests/pull/96) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.70 (Thu Sep 14 2023)

#### 🐛 Bug Fix

- Use `chromatic.config.json` rather than setting options in `main.js` [#94](https://github.com/chromaui/addon-visual-tests/pull/94) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.69 (Thu Sep 14 2023)

#### 🐛 Bug Fix

- UI: Hide panel in auth and loading states [#98](https://github.com/chromaui/addon-visual-tests/pull/98) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.68 (Thu Sep 14 2023)

#### 🐛 Bug Fix

- [AP 3560] Build UI for build status [#76](https://github.com/chromaui/addon-visual-tests/pull/76) ([@weeksling](https://github.com/weeksling) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.67 (Tue Sep 12 2023)

#### 🐛 Bug Fix

- Add a compose `@storybook/components` in our Storybook [#88](https://github.com/chromaui/addon-visual-tests/pull/88) ([@tmeasday](https://github.com/tmeasday) [@ndelangen](https://github.com/ndelangen))

#### Authors: 2

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.66 (Tue Sep 12 2023)

#### 🐛 Bug Fix

- Don't show eyebrow unnecessarily [#87](https://github.com/chromaui/addon-visual-tests/pull/87) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.65 (Mon Sep 11 2023)

#### 🐛 Bug Fix

- Show a notification when there is trouble accepting [#84](https://github.com/chromaui/addon-visual-tests/pull/84) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.64 (Fri Sep 08 2023)

#### 🐛 Bug Fix

- Notify users when a build is completed or when a build fails [#66](https://github.com/chromaui/addon-visual-tests/pull/66) ([@weeksling](https://github.com/weeksling) [@tmeasday](https://github.com/tmeasday) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 3

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Matthew Weeks ([@weeksling](https://github.com/weeksling))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.63 (Thu Sep 07 2023)

#### 🐛 Bug Fix

- Reviewing: Rerun query when accepting & un-accepting changes [#86](https://github.com/chromaui/addon-visual-tests/pull/86) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.62 (Thu Sep 07 2023)

#### 🐛 Bug Fix

- Add a bunch of `VisualTests` stories [#85](https://github.com/chromaui/addon-visual-tests/pull/85) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.61 (Thu Sep 07 2023)

#### 🐛 Bug Fix

- Avoid `@storybook/design-system` in favor of `@storybook/components` [#81](https://github.com/chromaui/addon-visual-tests/pull/81) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.60 (Thu Sep 07 2023)

#### 🐛 Bug Fix

- UI: Add ability to un-accept per story [#82](https://github.com/chromaui/addon-visual-tests/pull/82) ([@ndelangen](https://github.com/ndelangen) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.59 (Thu Sep 07 2023)

#### 🐛 Bug Fix

- Update to 7.1.0 of CLI [#83](https://github.com/chromaui/addon-visual-tests/pull/83) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.58 (Wed Sep 06 2023)

#### 🐛 Bug Fix

- Refactor `VisualTests` component into three [#80](https://github.com/chromaui/addon-visual-tests/pull/80) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.57 (Wed Sep 06 2023)

#### 🐛 Bug Fix

- Rename `VisualTests` stories [#79](https://github.com/chromaui/addon-visual-tests/pull/79) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.56 (Wed Sep 06 2023)

#### 🐛 Bug Fix

- Show capture error stack trace if there is one [#73](https://github.com/chromaui/addon-visual-tests/pull/73) ([@ghengeveld](https://github.com/ghengeveld))
- UI: Render the panel in JSX (but hidden) when inactive [#78](https://github.com/chromaui/addon-visual-tests/pull/78) ([@ndelangen](https://github.com/ndelangen))
- UI: Move toolbar button to sidebar [#77](https://github.com/chromaui/addon-visual-tests/pull/77) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.55 (Tue Sep 05 2023)

#### 🐛 Bug Fix

- Don't show menu when there's only one viewport or browser [#72](https://github.com/chromaui/addon-visual-tests/pull/72) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.54 (Tue Sep 05 2023)

#### 🐛 Bug Fix

- Add option to accept entire build [#71](https://github.com/chromaui/addon-visual-tests/pull/71) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.53 (Mon Sep 04 2023)

#### 🐛 Bug Fix

- Clear storyStatus when no longer relevant [#65](https://github.com/chromaui/addon-visual-tests/pull/65) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.52 (Mon Sep 04 2023)

#### 🐛 Bug Fix

- Fix status title and viewport/browser selector for accepted stories [#70](https://github.com/chromaui/addon-visual-tests/pull/70) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.51 (Mon Sep 04 2023)

#### 🐛 Bug Fix

- Separate running/latest build from viewed stories [#69](https://github.com/chromaui/addon-visual-tests/pull/69) ([@tmeasday](https://github.com/tmeasday))
- Merge branch 'tom/ap-3560-build-ui-for-build-status' into tom/ap-3544-implement-build-of-out-date-behaviour [#68](https://github.com/chromaui/addon-visual-tests/pull/68) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.50 (Fri Sep 01 2023)

#### 🐛 Bug Fix

- Accidental unmerged PR [#67](https://github.com/chromaui/addon-visual-tests/pull/67) ([@tmeasday](https://github.com/tmeasday) [@weeksling](https://github.com/weeksling))
- Send mainPath and configDir on update success/failure [#53](https://github.com/chromaui/addon-visual-tests/pull/53) ([@tmeasday](https://github.com/tmeasday))

#### 📝 Documentation

- Docs: Adds newly added flags to the documentation [#63](https://github.com/chromaui/addon-visual-tests/pull/63) ([@jonniebigodes](https://github.com/jonniebigodes))

#### Authors: 3

- [@jonniebigodes](https://github.com/jonniebigodes)
- Matthew Weeks ([@weeksling](https://github.com/weeksling))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.49 (Wed Aug 30 2023)

#### 🐛 Bug Fix

- upgrade storybook & make development easier [#62](https://github.com/chromaui/addon-visual-tests/pull/62) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.48 (Wed Aug 30 2023)

#### 🐛 Bug Fix

- Storybook API: use `useAddonState` from `manager-api` [#54](https://github.com/chromaui/addon-visual-tests/pull/54) ([@ndelangen](https://github.com/ndelangen) [@tmeasday](https://github.com/tmeasday))

#### Authors: 2

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.47 (Wed Aug 30 2023)

#### 🐛 Bug Fix

- fix: center run button [#60](https://github.com/chromaui/addon-visual-tests/pull/60) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.46 (Tue Aug 29 2023)

#### 🐛 Bug Fix

- Fix: Updates the the link to the Visual Testing addon documentation [#61](https://github.com/chromaui/addon-visual-tests/pull/61) ([@jonniebigodes](https://github.com/jonniebigodes))

#### 📝 Documentation

- Docs: Minor documentation improvements [#50](https://github.com/chromaui/addon-visual-tests/pull/50) ([@jonniebigodes](https://github.com/jonniebigodes))

#### Authors: 1

- [@jonniebigodes](https://github.com/jonniebigodes)

---

## v0.0.45 (Tue Aug 29 2023)

#### 🐛 Bug Fix

- Proper short circuit for prod [#59](https://github.com/chromaui/addon-visual-tests/pull/59) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.44 (Tue Aug 29 2023)

#### 🐛 Bug Fix

- Add a couple more useful options [#58](https://github.com/chromaui/addon-visual-tests/pull/58) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.43 (Tue Aug 29 2023)

#### 🐛 Bug Fix

- Fix issue with run tests button [#57](https://github.com/chromaui/addon-visual-tests/pull/57) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.42 (Tue Aug 29 2023)

#### 🐛 Bug Fix

- Remove the run tests button if user is not logged in or the projectId is not set. [#52](https://github.com/chromaui/addon-visual-tests/pull/52) ([@weeksling](https://github.com/weeksling) [@ndelangen](https://github.com/ndelangen) [@tmeasday](https://github.com/tmeasday))
- use mswLoader instead of decorator [#30](https://github.com/chromaui/addon-visual-tests/pull/30) ([@yannbf](https://github.com/yannbf) [@tmeasday](https://github.com/tmeasday))

#### Authors: 4

- Matthew Weeks ([@weeksling](https://github.com/weeksling))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))
- Yann Braga ([@yannbf](https://github.com/yannbf))

---

## v0.0.41 (Tue Aug 29 2023)

#### 🐛 Bug Fix

- Show instructional UI if main.js updating fails [#41](https://github.com/chromaui/addon-visual-tests/pull/41) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.40 (Sat Aug 26 2023)

#### 🐛 Bug Fix

- Add SidebarBottom to toggle sidebar filtering based on story status [#45](https://github.com/chromaui/addon-visual-tests/pull/45) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.39 (Sat Aug 26 2023)

#### 🐛 Bug Fix

- Update `selectedTest` whenever tests change (e.g. when switching stories) [#51](https://github.com/chromaui/addon-visual-tests/pull/51) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.38 (Fri Aug 25 2023)

#### 🐛 Bug Fix

- Use local schema file for graphql-codegen [#49](https://github.com/chromaui/addon-visual-tests/pull/49) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.37 (Fri Aug 25 2023)

#### 🐛 Bug Fix

- Allow passing `buildScriptName` as addon option [#44](https://github.com/chromaui/addon-visual-tests/pull/44) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.36 (Thu Aug 24 2023)

#### 🐛 Bug Fix

- Always show last (potentially local) build on branch [#46](https://github.com/chromaui/addon-visual-tests/pull/46) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.35 (Thu Aug 24 2023)

#### 🐛 Bug Fix

- Read configDir and use for `main.js` location [#39](https://github.com/chromaui/addon-visual-tests/pull/39) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.34 (Wed Aug 23 2023)

#### 🐛 Bug Fix

- add story for baselineImageVisible: true on SnapshotComparison [#47](https://github.com/chromaui/addon-visual-tests/pull/47) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.33 (Wed Aug 23 2023)

#### 🐛 Bug Fix

- Add toggle to show baseline snapshot image [#38](https://github.com/chromaui/addon-visual-tests/pull/38) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.32 (Wed Aug 23 2023)

#### 🐛 Bug Fix

- Refactor `SnapshotImage` to handle overlay images and scaling [#40](https://github.com/chromaui/addon-visual-tests/pull/40) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.31 (Wed Aug 23 2023)

#### 🐛 Bug Fix

- Fix bug that hid the last project in the list [#27](https://github.com/chromaui/addon-visual-tests/pull/27) ([@weeksling](https://github.com/weeksling))

#### Authors: 1

- Matthew Weeks ([@weeksling](https://github.com/weeksling))

---

## v0.0.30 (Tue Aug 22 2023)

#### 🐛 Bug Fix

- Implement UI for 'project linked' screen [#42](https://github.com/chromaui/addon-visual-tests/pull/42) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.29 (Tue Aug 22 2023)

#### 🐛 Bug Fix

- Query `testsForStory` and `testsForStatus` separately to avoid pagination [#37](https://github.com/chromaui/addon-visual-tests/pull/37) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.28 (Tue Aug 22 2023)

#### 🐛 Bug Fix

- Remove/hide render settings and warnings screens for now [#43](https://github.com/chromaui/addon-visual-tests/pull/43) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.27 (Tue Aug 22 2023)

#### 🐛 Bug Fix

- Mark all builds from the addon as local [#25](https://github.com/chromaui/addon-visual-tests/pull/25) ([@tmeasday](https://github.com/tmeasday))
- Filter `Project.lastBuild` query by `localBuilds: { localBuildEmailHash }` so we don't see others' local builds [#26](https://github.com/chromaui/addon-visual-tests/pull/26) ([@ndelangen](https://github.com/ndelangen) [@tmeasday](https://github.com/tmeasday) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 3

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.26 (Tue Aug 22 2023)

#### 🐛 Bug Fix

- Don't show the `SnapshotComparison` for skipped stories [#33](https://github.com/chromaui/addon-visual-tests/pull/33) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.25 (Mon Aug 21 2023)

#### 🐛 Bug Fix

- Refactor `BuildInfo` -> `StoryInfo` [#36](https://github.com/chromaui/addon-visual-tests/pull/36) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.24 (Fri Aug 18 2023)

#### 🐛 Bug Fix

- Send a sessionId on graphql requests [#22](https://github.com/chromaui/addon-visual-tests/pull/22) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.23 (Thu Aug 17 2023)

#### 🐛 Bug Fix

- Ensure we actually typecheck [#35](https://github.com/chromaui/addon-visual-tests/pull/35) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.22 (Wed Aug 16 2023)

#### 🐛 Bug Fix

- Poll for Git repository hash and set `isOutdated` when it changes [#31](https://github.com/chromaui/addon-visual-tests/pull/31) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.21 (Wed Aug 16 2023)

#### 🐛 Bug Fix

- Upgrade to SB7.3 [#32](https://github.com/chromaui/addon-visual-tests/pull/32) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.20 (Mon Aug 14 2023)

#### 🐛 Bug Fix

- Add footer menu to link project screen [#29](https://github.com/chromaui/addon-visual-tests/pull/29) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.19 (Thu Aug 10 2023)

#### 🐛 Bug Fix

- Realtime git info [#24](https://github.com/chromaui/addon-visual-tests/pull/24) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.18 (Wed Aug 09 2023)

#### 🐛 Bug Fix

- Update OAuth Client ID [#28](https://github.com/chromaui/addon-visual-tests/pull/28) ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 1

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))

---

## v0.0.17 (Mon Aug 07 2023)

#### 🐛 Bug Fix

- upgrade storybook [#23](https://github.com/chromaui/addon-visual-tests/pull/23) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v0.0.16 (Tue Aug 01 2023)

#### 🐛 Bug Fix

- Show reviewing errors in browser console and improve dev setup [#21](https://github.com/chromaui/addon-visual-tests/pull/21) ([@tmeasday](https://github.com/tmeasday))

#### Authors: 1

- Tom Coleman ([@tmeasday](https://github.com/tmeasday))

---

## v0.0.15 (Thu Jul 27 2023)

#### 🐛 Bug Fix

- Use GH_TOKEN for releases [#20](https://github.com/chromaui/addon-visual-tests/pull/20) ([@tmeasday](https://github.com/tmeasday))
- Don't force node@18 for package consumers [#19](https://github.com/chromaui/addon-visual-tests/pull/19) ([@tmeasday](https://github.com/tmeasday))
- Refactor `VisualTests` to allow selecting viewport + browser. [#18](https://github.com/chromaui/addon-visual-tests/pull/18) ([@tmeasday](https://github.com/tmeasday))
- Set sidebar status from build result [#11](https://github.com/chromaui/addon-visual-tests/pull/11) ([@tmeasday](https://github.com/tmeasday))
- Allow rerunning builds for the same commit [#17](https://github.com/chromaui/addon-visual-tests/pull/17) ([@tmeasday](https://github.com/tmeasday))
- Revert to yarn 1 [#13](https://github.com/chromaui/addon-visual-tests/pull/13) ([@tmeasday](https://github.com/tmeasday))
- Implement accept and batch accept actions using `reviewTest` mutation [#16](https://github.com/chromaui/addon-visual-tests/pull/16) ([@ghengeveld](https://github.com/ghengeveld))
- Show project picker when no project id is in `main.js` [#10](https://github.com/chromaui/addon-visual-tests/pull/10) ([@weeksling](https://github.com/weeksling) [@tmeasday](https://github.com/tmeasday) [@ghengeveld](https://github.com/ghengeveld) [@ndelangen](https://github.com/ndelangen))
- Do "typecasting" the way graphql-codegen intends [#14](https://github.com/chromaui/addon-visual-tests/pull/14) ([@tmeasday](https://github.com/tmeasday))
- Add very basic install instructions with details on how to work around jackspeak issue [#12](https://github.com/chromaui/addon-visual-tests/pull/12) ([@tmeasday](https://github.com/tmeasday))
- Implement test screen UI [#7](https://github.com/chromaui/addon-visual-tests/pull/7) ([@ghengeveld](https://github.com/ghengeveld))
- Stricter linting and improved DX [#9](https://github.com/chromaui/addon-visual-tests/pull/9) ([@ghengeveld](https://github.com/ghengeveld))
- Add chromatic, linting, TS checks [#8](https://github.com/chromaui/addon-visual-tests/pull/8) ([@tmeasday](https://github.com/tmeasday) [@thafryer](https://github.com/thafryer) [@ghengeveld](https://github.com/ghengeveld))
- Setup Storybook with light and dark theme and multiple viewports [#6](https://github.com/chromaui/addon-visual-tests/pull/6) ([@ghengeveld](https://github.com/ghengeveld))
- Build: Switch to use pnpm [#5](https://github.com/chromaui/addon-visual-tests/pull/5) ([@ndelangen](https://github.com/ndelangen) [@ghengeveld](https://github.com/ghengeveld) [@weeksling](https://github.com/weeksling))
- Onboarding UI AP-3252 [#2](https://github.com/chromaui/addon-visual-tests/pull/2) ([@ghengeveld](https://github.com/ghengeveld) [@weeksling](https://github.com/weeksling))
- Switch to use node API defined in CLI [#1](https://github.com/chromaui/addon-visual-tests/pull/1) ([@tmeasday](https://github.com/tmeasday))
- Change addon name to `@chromaui/addon-visual-tests` [#4](https://github.com/chromaui/addon-visual-tests/pull/4) ([@tmeasday](https://github.com/tmeasday))

#### ⚠️ Pushed to `main`

- Ensure we checkout with the right token ([@tmeasday](https://github.com/tmeasday))
- empty commit for testing ([@tmeasday](https://github.com/tmeasday))
- Make button say "run tests" ([@tmeasday](https://github.com/tmeasday))
- Very basic first POC ([@tmeasday](https://github.com/tmeasday))
- project setup ([@tmeasday](https://github.com/tmeasday))
- Initial commit ([@tmeasday](https://github.com/tmeasday))

#### Authors: 5

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Jarel Fryer ([@thafryer](https://github.com/thafryer))
- Matthew Weeks ([@weeksling](https://github.com/weeksling))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Tom Coleman ([@tmeasday](https://github.com/tmeasday))
