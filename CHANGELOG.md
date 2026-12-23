# @omnidotdev/manifold-app

## 0.1.2

### Patch Changes

- [#92](https://github.com/omnidotdev/manifold-app/pull/92) [`4c8f8b6`](https://github.com/omnidotdev/manifold-app/commit/4c8f8b6f04a163124f2f8c977eeefd5f6d636a98) Thanks [@coopbri](https://github.com/coopbri)! - Picking an option from a dropdown whose list hangs below the bottom of a dialog (for example, a token's expiry) no longer closes the dialog.

- [#126](https://github.com/omnidotdev/manifold-app/pull/126) [`ab0610f`](https://github.com/omnidotdev/manifold-app/commit/ab0610ffa3f2d2c1a5dcbf4ad36690a901d78fca) Thanks [@coopbri](https://github.com/coopbri)! - Self-hosted installs no longer trust a client-sent `cf-connecting-ip` header for sign-in rate limits and session IPs. Set `TRUSTED_PROXY_HEADERS=cf-connecting-ip` when the app runs behind Cloudflare.

- [#125](https://github.com/omnidotdev/manifold-app/pull/125) [`49d74ba`](https://github.com/omnidotdev/manifold-app/commit/49d74ba0d69d28bd54714682c2738bc86b624f0c) Thanks [@coopbri](https://github.com/coopbri)! - The pricing FAQ now lists the payment methods checkout accepts: credit and debit cards.

- [#122](https://github.com/omnidotdev/manifold-app/pull/122) [`f44a04e`](https://github.com/omnidotdev/manifold-app/commit/f44a04efdd4c1447bd7d203c6ffc7bbc0be0d135) Thanks [@coopbri](https://github.com/coopbri)! - A workspace address typed with capital letters, like /@Acme, now opens the workspace at its lowercase address.

- [#124](https://github.com/omnidotdev/manifold-app/pull/124) [`8d535c0`](https://github.com/omnidotdev/manifold-app/commit/8d535c01a82a27bd32b4bcc6162baee264c57eee) Thanks [@coopbri](https://github.com/coopbri)! - The Free plan on the pricing page now lists its 1 namespace.

- [#90](https://github.com/omnidotdev/manifold-app/pull/90) [`09ec00e`](https://github.com/omnidotdev/manifold-app/commit/09ec00e847a1a8dc1795b360cb79f1545d43e054) Thanks [@coopbri](https://github.com/coopbri)! - Dialogs, dropdowns, menus, cards, tabs, and form fields now use the shared Omni components, so they match the rest of Omni. Deleting a schema or revoking a token now confirms in the shared confirmation dialog, which shows progress and any error while the action runs. Menu items show a pointer, and dialogs keep a gutter on phones.

  Press `?` anywhere, or pick "Keyboard shortcuts" in the command palette, to see every keyboard shortcut.

## 0.1.1

### Patch Changes

- [#116](https://github.com/omnidotdev/manifold-app/pull/116) [`2397b77`](https://github.com/omnidotdev/manifold-app/commit/2397b7724d5b2265382b4937bdd5fafe5d5d6c3e) Thanks [@coopbri](https://github.com/coopbri)! - Signing in to Manifold works again. After the last update, signing in could bring you back to the same page still signed out; Manifold now picks up your sign-in as before.

- [#114](https://github.com/omnidotdev/manifold-app/pull/114) [`e782e4a`](https://github.com/omnidotdev/manifold-app/commit/e782e4aeeaea912a1d24a382f30e9cc874ae294c) Thanks [@coopbri](https://github.com/coopbri)! - Signing out of Omni and back in somewhere else no longer leaves Manifold's pages empty. Manifold notices its sign-in ended and signs you back in on its own (with no prompt while your Omni sign-in is active), returning you to the same page. With several Manifold tabs open, one tab signs in and the others reload once it is done, so sign-in no longer fails when tabs race. If signing back in on its own does not work, the page offers a "Sign in again" button instead.

- [#120](https://github.com/omnidotdev/manifold-app/pull/120) [`34e32ae`](https://github.com/omnidotdev/manifold-app/commit/34e32aeedd041bcb39e6a7b53c36177db360729a) Thanks [@coopbri](https://github.com/coopbri)! - The app now serves its own robots.txt and sitemap.xml, so search engines find its public pages at their current address. The structured data in each page's head is now escaped safely.

- [#118](https://github.com/omnidotdev/manifold-app/pull/118) [`e0dddc1`](https://github.com/omnidotdev/manifold-app/commit/e0dddc1660a03c5557a8f5568fb65d7719dcc28e) Thanks [@coopbri](https://github.com/coopbri)! - Opening a Manifold link while signed out (a link to a package or schema, say) now goes straight to sign-in and returns to that page afterwards, instead of landing on the registry home.

- [#121](https://github.com/omnidotdev/manifold-app/pull/121) [`94563f1`](https://github.com/omnidotdev/manifold-app/commit/94563f12062821d2566f8767fd96e26e26845d3d) Thanks [@coopbri](https://github.com/coopbri)! - Stay signed in when you sign in to another Omni app.

## 0.1.0

### Minor Changes

- [#99](https://github.com/omnidotdev/manifold-app/pull/99) [`7419efc`](https://github.com/omnidotdev/manifold-app/commit/7419efc95731b32159f64d0801a6696d7badaa1d) Thanks [@coopbri](https://github.com/coopbri)! - Signing in or out of Omni in another app now carries over here

- [#98](https://github.com/omnidotdev/manifold-app/pull/98) [`8ec2de2`](https://github.com/omnidotdev/manifold-app/commit/8ec2de2cf157ff448bf7f5465a8f1c7106a80c79) Thanks [@coopbri](https://github.com/coopbri)! - Links to your Omni account now open it as the same account you use in Manifold, even when another account is signed in on the browser

### Patch Changes

- [#86](https://github.com/omnidotdev/manifold-app/pull/86) [`eac7bb4`](https://github.com/omnidotdev/manifold-app/commit/eac7bb40bf03ac4e09cf832f47fbc5a2eed2d56e) Thanks [@coopbri](https://github.com/coopbri)! - Show a workspace's real plan on its billing page. Plan reads now reach the billing service with Manifold's service key, so a paid or comped plan no longer falls back to Free, and a workspace's plan can only be read by its own members.

- [#100](https://github.com/omnidotdev/manifold-app/pull/100) [`0e1225e`](https://github.com/omnidotdev/manifold-app/commit/0e1225efc771be0728de267ecd7ba9d9c65a80c1) Thanks [@coopbri](https://github.com/coopbri)! - A tab left open across an update now moves onto the latest version: coming back to an idle tab reloads it, and while something would be lost (typed text, a running request, or an open dialog) a "Manifold has been updated" notice offers a Reload button. A page that hits a file removed by an update reloads once instead of showing an error

- [#113](https://github.com/omnidotdev/manifold-app/pull/113) [`6ac61b9`](https://github.com/omnidotdev/manifold-app/commit/6ac61b92908b9aebccde4885b0ea3660a56b0807) Thanks [@coopbri](https://github.com/coopbri)! - The "has been updated" notice no longer appears when nothing you use changed, and Reload always lands on the new version

- [#102](https://github.com/omnidotdev/manifold-app/pull/102) [`51a1501`](https://github.com/omnidotdev/manifold-app/commit/51a1501c04b2570eac1b546df46f97ae1c0c370f) Thanks [@coopbri](https://github.com/coopbri)! - The favicon, app icons, and in-app logo now use Manifold's current logo from the Omni product catalog

- [#104](https://github.com/omnidotdev/manifold-app/pull/104) [`ffdceb8`](https://github.com/omnidotdev/manifold-app/commit/ffdceb8cbba836f00503af3ec7ffa5f50da2833d) Thanks [@coopbri](https://github.com/coopbri)! - Opening a dialog on a long page no longer jumps the page behind it to the top.

- [#108](https://github.com/omnidotdev/manifold-app/pull/108) [`aa165e4`](https://github.com/omnidotdev/manifold-app/commit/aa165e4bdbeb9e23483570bf46119ff4b16f7ed2) Thanks [@coopbri](https://github.com/coopbri)! - Show every namespace, repository, artifact, and tag in the registry, so large namespaces and repositories no longer risk listing only the first 100, and repository pages open even when their namespace holds more than 100 repositories

- [#109](https://github.com/omnidotdev/manifold-app/pull/109) [`d82f40a`](https://github.com/omnidotdev/manifold-app/commit/d82f40a866e5aa163ecfcdfe22799dd9f48312c9) Thanks [@coopbri](https://github.com/coopbri)! - The query cost check in CI now prices every GraphQL operation the way manifold-api does (at the rows each list reads, at most 100 per page), against its new limit.

- [#106](https://github.com/omnidotdev/manifold-app/pull/106) [`6530f6f`](https://github.com/omnidotdev/manifold-app/commit/6530f6f65f4dfdf329425219724151989b624524) Thanks [@coopbri](https://github.com/coopbri)! - The share image now has a fingerprinted URL that changes whenever the image does, so link previews on Threads, X, LinkedIn, and chat apps show the current card instead of a cached one.

- [#83](https://github.com/omnidotdev/manifold-app/pull/83) [`743431e`](https://github.com/omnidotdev/manifold-app/commit/743431ece2adff7b1e2cd11beb28e08913ecd93b) Thanks [@coopbri](https://github.com/coopbri)! - Buy and manage plans on the Omni account hub. Picking a workspace on a pricing card now opens the hub's confirm step for that plan and workspace, and a new workspace is created on the hub's workspaces console. Manage subscription on a workspace's billing page and Manage subscriptions on the profile page open plan management on the account hub, where plans are changed, canceled, or reactivated; all of them come back to Manifold. The in-app checkout, billing portal, and Cancel Plan / Reactivate Plan buttons are removed.

- [#101](https://github.com/omnidotdev/manifold-app/pull/101) [`8139605`](https://github.com/omnidotdev/manifold-app/commit/8139605147ca008cf6b0942f0b40ac35cd3f4122) Thanks [@coopbri](https://github.com/coopbri)! - Plan limits and features are read correctly whatever form the billing service sends them in.

- [#88](https://github.com/omnidotdev/manifold-app/pull/88) [`dad07ef`](https://github.com/omnidotdev/manifold-app/commit/dad07ef31029a0364823c4c2d8050a0497f47b49) Thanks [@coopbri](https://github.com/coopbri)! - Stop writing users' email addresses to the logs: a failed sign-in token check logs only the error message, not the user's email and name, by moving to `@omnidotdev/providers` v0.2.0.

- [#87](https://github.com/omnidotdev/manifold-app/pull/87) [`89294f0`](https://github.com/omnidotdev/manifold-app/commit/89294f0eb538590ac3edce64538ad96b7c44478c) Thanks [@coopbri](https://github.com/coopbri)! - Keep you signed in after your session refreshes in the background

- [#96](https://github.com/omnidotdev/manifold-app/pull/96) [`c6728e4`](https://github.com/omnidotdev/manifold-app/commit/c6728e4a64eb0dfc1de210a977c9c6898443def1) Thanks [@coopbri](https://github.com/coopbri)! - Sign-in session data sent to the browser no longer includes the session token

- [#93](https://github.com/omnidotdev/manifold-app/pull/93) [`ba020e6`](https://github.com/omnidotdev/manifold-app/commit/ba020e6a4969367f8126fb16a6f754896642e9b4) Thanks [@coopbri](https://github.com/coopbri)! - Fonts are now served from Manifold itself instead of Google Fonts, so loading the app no longer sends your IP address to Google.

- [#97](https://github.com/omnidotdev/manifold-app/pull/97) [`c40ebec`](https://github.com/omnidotdev/manifold-app/commit/c40ebec1237f80a36fc5fe757941d7146dba156c) Thanks [@coopbri](https://github.com/coopbri)! - Sign-in tokens stay out of reach of scripts running on the page: the session token is no longer returned to the browser

- [#89](https://github.com/omnidotdev/manifold-app/pull/89) [`6df090f`](https://github.com/omnidotdev/manifold-app/commit/6df090fbf342b1786627939e2c582d327e38c5e1) Thanks [@coopbri](https://github.com/coopbri)! - The workspace menu now scrolls when you belong to many workspaces, shows each workspace's handle, links to managing your workspaces on your Omni account, and matches the rest of Omni

- [#103](https://github.com/omnidotdev/manifold-app/pull/103) [`21596a5`](https://github.com/omnidotdev/manifold-app/commit/21596a58b28fff50f0bb4a1a794b729241451263) Thanks [@coopbri](https://github.com/coopbri)! - Picking a workspace for a plan on the pricing page now shows its logo, name, Personal badge and handle, like the workspace switcher, and the workspaces page shows each workspace's logo, name and handle the same way. The page behind an open dialog now stays put instead of scrolling.
