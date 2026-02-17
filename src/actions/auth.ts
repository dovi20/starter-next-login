"use server";

import { hash } from "bcryptjs";
import { eq, or } from "drizzle-orm";
import { AuthError } from "next-auth";

import { signIn, signOut } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { SignUpSchema } from "@/lib/validators";

// ─── Sign Up ──────────────────────────────────────────────────────

export async function signUp(
    _prevState: { success: boolean; error?: string } | undefined,
    formData: FormData
) {
    // 1. Parse & validate input with Zod
    const parsed = SignUpSchema.safeParse({
        name: formData.get("name"),
        username: formData.get("username"),
        email: formData.get("email"),
        password: formData.get("password"),
    });

    if (!parsed.success) {
        return {
            success: false,
            error: parsed.error.issues[0]?.message ?? "Invalid input",
        };
    }

    const { name, username, email, password } = parsed.data;

    try {
        // 2. Check if user already exists
        const [existingUser] = await db
            .select({ id: users.id })
            .from(users)
            .where(or(eq(users.email, email), eq(users.username, username)))
            .limit(1);

        if (existingUser) {
            // Generic message to prevent User Enumeration attacks
            return {
                success: false,
                error: "Could not create account. Please try again.",
            };
        }

        // 3. Hash password
        const passwordHash = await hash(password, 12);

        // 4. Insert user
        await db.insert(users).values({
            name,
            username,
            email,
            passwordHash,
        });

        return { success: true };
    } catch {
        return {
            success: false,
            error: "Something went wrong. Please try again.",
        };
    }
}

// ─── Login ────────────────────────────────────────────────────────

export async function login(
    _prevState: { success: boolean; error?: string } | undefined,
    formData: FormData
) {
    try {
        await signIn("credentials", {
            email: formData.get("email") as string,
            password: formData.get("password") as string,
            redirectTo: "/dashboard",
        });

        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return { success: false, error: "Invalid email or password" };
                default:
                    return { success: false, error: "Something went wrong" };
            }
        }
        // Next.js redirects throw an error — rethrow to allow the redirect
        throw error;
    }
}

// ─── Logout ───────────────────────────────────────────────────────

export async function logout() {
    await signOut({ redirectTo: "/" });
}
