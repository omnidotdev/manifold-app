---
"@omnidotdev/manifold-app": patch
---

Signing out of Omni and back in somewhere else no longer leaves Manifold's pages empty. Manifold notices its sign-in ended and signs you back in on its own (with no prompt while your Omni sign-in is active), returning you to the same page. With several Manifold tabs open, one tab signs in and the others reload once it is done, so sign-in no longer fails when tabs race. If signing back in on its own does not work, the page offers a "Sign in again" button instead.
