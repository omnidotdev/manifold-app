import {
  SessionRecoveryNotice,
  useIdentitySync,
} from "@omnidotdev/providers/react";
import { buttonVariants } from "@omnidotdev/thornberry/button";
import {
  Outlet,
  createFileRoute,
  redirect,
  useRouter,
} from "@tanstack/react-router";

import { followSignOut, followSwitch } from "@/lib/auth/followIdentity";

export const Route = createFileRoute("/_app")({
  beforeLoad: async ({ context: { auth }, location }) => {
    // keep the page asked for (an email link, say) through sign-in
    if (!auth) throw redirect({ to: "/", search: { redirect: location.href } });
  },
  component: AuthLayout,
});

/**
 * Auth layout.
 */
function AuthLayout() {
  const router = useRouter();
  const { auth, authBaseUrl } = Route.useRouteContext();

  // Stay signed in as the same account as Omni (follow a switch or sign-out
  // made in another app), and restore a sign-in Omni ended, once across every
  // tab so tabs never race each other's sign-in
  const { recovery, signInAgain } = useIdentitySync({
    authBaseUrl,
    subject: auth?.user?.identityProviderId,
    authStatus: auth?.authStatus,
    idpSessionHash: auth?.idpSessionHash,
    onSignedOut: followSignOut,
    onSwitched: followSwitch,
    recheck: () => router.invalidate(),
  });

  if (recovery !== "idle") {
    // A sign-in that ended shows a short wait while it is restored, or a
    // "Sign in again" prompt, never empty pages
    return (
      <SessionRecoveryNotice
        recovery={recovery}
        onSignIn={signInAgain}
        className="container mx-auto flex flex-col items-center gap-3 px-4 py-24 text-center"
        titleClassName="font-semibold text-xl"
        textClassName="max-w-sm text-muted-foreground text-sm"
        buttonClassName={buttonVariants({ className: "mt-2" })}
      />
    );
  }

  return <Outlet />;
}
