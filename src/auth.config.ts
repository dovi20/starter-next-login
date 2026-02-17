import type { NextAuthConfig } from "next-auth";

/**
 * Edge-compatible Auth.js configuration.
 * This file is used by the middleware (Edge Runtime) and must NOT
 * include any Node.js-only dependencies (e.g., bcryptjs, Drizzle adapter).
 */
export const authConfig = {
    pages: {
        signIn: "/login",
        newUser: "/register",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
            const isOnAuth =
                nextUrl.pathname.startsWith("/login") ||
                nextUrl.pathname.startsWith("/register");

            if (isOnDashboard) {
                // Redirect unauthenticated users to login
                return isLoggedIn;
            }

            if (isOnAuth && isLoggedIn) {
                // Redirect logged-in users away from auth pages
                return Response.redirect(new URL("/dashboard", nextUrl));
            }

            return true;
        },
    },
    providers: [], // Populated in auth.ts — kept empty here for Edge compatibility
} satisfies NextAuthConfig;
