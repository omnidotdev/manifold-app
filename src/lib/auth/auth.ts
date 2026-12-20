import {
  createOmniOAuthConfig,
  redactSessionToken,
} from "@omnidotdev/providers/auth";
import { getCookie } from "@tanstack/react-start/server";
import { betterAuth } from "better-auth";
import { customSession, genericOAuth } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";

import { authCache } from "@/lib/auth/authCache";
import { betterAuthIpAddress } from "@/lib/auth/clientIp";
import {
  AUTH_BASE_URL,
  AUTH_CLIENT_ID,
  AUTH_CLIENT_SECRET,
  AUTH_INTERNAL_URL,
  BASE_URL,
} from "@/lib/config/env.config";

const { AUTH_SECRET } = process.env;

/**
 * Auth server client.
 */
const auth = betterAuth({
  baseURL: BASE_URL,
  basePath: "/api/auth",
  secret: AUTH_SECRET,
  trustedOrigins: BASE_URL ? [BASE_URL] : [],
  session: {
    // extend session expiration to 30 days
    expiresIn: 60 * 60 * 24 * 30,
    // refresh session if older than 1 day
    updateAge: 60 * 60 * 24,
    // enable cookie caching for stateless session validation
    cookieCache: {
      enabled: true,
      // cache session in cookie for 7 days
      maxAge: 60 * 60 * 24 * 30,
      // use encrypted JWE for security
      strategy: "jwe",
      // auto-refresh cookie before expiry (critical for stateless mode)
      refreshCache: true,
    },
  },
  account: {
    // store OAuth tokens (access token, refresh token) in a signed cookie for stateless mode to enable automatic token refresh without a database
    storeAccountCookie: true,
  },
  advanced: {
    // Resolve the client IP for Better Auth's per-IP rate limits and session
    // IPs. Provider headers such as `cf-connecting-ip` are believed only when
    // TRUSTED_PROXY_HEADERS names them (by default only on Kubernetes, where
    // the Fractal edge overwrites them), so a self-hosted install never keys a
    // limit on an IP the client chose (see lib/auth/clientIp)
    ipAddress: betterAuthIpAddress(),
    // use custom cookie prefix to avoid collision with IDP cookies
    cookiePrefix: "manifold",
  },
  plugins: [
    genericOAuth({
      config: [
        {
          ...createOmniOAuthConfig({
            clientId: AUTH_CLIENT_ID!,
            clientSecret: AUTH_CLIENT_SECRET!,
            authBaseUrl: AUTH_BASE_URL!,
            authInternalUrl: AUTH_INTERNAL_URL!,
          }),
          // better-auth 1.7 expects `authorizationUrlParams` to be a Record; the
          // helper returns a function (used only for screen_hint, which this
          // app does not use), so clear it to satisfy the new type
          authorizationUrlParams: undefined,
          // Keep the defensive claim mapping: a missing name or email maps to
          // an empty string rather than undefined
          mapProfileToUser: (profile) => ({
            name: typeof profile.name === "string" ? profile.name : "",
            email: typeof profile.email === "string" ? profile.email : "",
            emailVerified:
              typeof profile.email_verified === "boolean"
                ? profile.email_verified
                : false,
            image:
              typeof profile.picture === "string" ? profile.picture : undefined,
          }),
        },
      ],
    }),
    // Keep the session token out of get-session responses, so page scripts
    // can never read it
    redactSessionToken(),
    customSession(async ({ user, session }) => {
      let identityProviderId: string | null = null;

      const cachedValue = getCookie(authCache.cookieName);
      if (cachedValue) {
        const cached = await authCache.decrypt(cachedValue);
        if (cached) {
          identityProviderId = cached.identityProviderId;
        }
      }

      return {
        user: {
          ...user,
          identityProviderId,
        },
        session,
      };
    }),

    // NB: must be the last plugin in the array
    tanstackStartCookies(),
  ],
});

export default auth;
