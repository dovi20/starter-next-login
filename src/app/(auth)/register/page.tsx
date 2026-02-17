"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { User, AtSign, Mail, Lock, UserPlus } from "lucide-react";
import { signUp } from "@/actions/auth";
import { SubmitButton } from "@/components/ui/submit-button";

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.75rem 1rem 0.75rem 2.75rem",
    background: "var(--muted)",
    color: "var(--foreground)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    fontSize: "0.875rem",
    outline: "none",
    transition: "border-color 0.2s",
};

export default function RegisterPage() {
    const router = useRouter();
    const [state, formAction] = useActionState(signUp, undefined);

    useEffect(() => {
        if (!state) return;
        if (state.success) {
            toast.success("Account created! Please sign in.");
            router.push("/login");
        } else if (state.error) {
            toast.error(state.error);
        }
    }, [state, router]);

    return (
        <div
            style={{
                minHeight: "100dvh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "2rem",
            }}
        >
            <div
                className="glass animate-fade-in glow"
                style={{
                    width: "100%",
                    maxWidth: "24rem",
                    padding: "2.5rem",
                    borderRadius: "calc(var(--radius) + 4px)",
                }}
            >
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <div
                        className="animate-pulse-ring"
                        style={{
                            width: "3rem",
                            height: "3rem",
                            borderRadius: "var(--radius)",
                            background: "rgba(99,102,241,0.15)",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginBottom: "1rem",
                        }}
                    >
                        <UserPlus size={22} style={{ color: "#818cf8" }} />
                    </div>
                    <h1
                        style={{
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            marginBottom: "0.375rem",
                        }}
                    >
                        Create account
                    </h1>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
                        Get started in under a minute
                    </p>
                </div>

                {/* Form */}
                <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {/* Name */}
                    <div style={{ position: "relative" }}>
                        <User
                            size={16}
                            style={{
                                position: "absolute",
                                left: "0.875rem",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "var(--muted-foreground)",
                            }}
                        />
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Full name"
                            required
                            style={inputStyle}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                        />
                    </div>

                    {/* Username */}
                    <div style={{ position: "relative" }}>
                        <AtSign
                            size={16}
                            style={{
                                position: "absolute",
                                left: "0.875rem",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "var(--muted-foreground)",
                            }}
                        />
                        <input
                            id="username"
                            name="username"
                            type="text"
                            placeholder="Username"
                            required
                            style={inputStyle}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                        />
                    </div>

                    {/* Email */}
                    <div style={{ position: "relative" }}>
                        <Mail
                            size={16}
                            style={{
                                position: "absolute",
                                left: "0.875rem",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "var(--muted-foreground)",
                            }}
                        />
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Email address"
                            required
                            style={inputStyle}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                        />
                    </div>

                    {/* Password */}
                    <div style={{ position: "relative" }}>
                        <Lock
                            size={16}
                            style={{
                                position: "absolute",
                                left: "0.875rem",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "var(--muted-foreground)",
                            }}
                        />
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Password (8+ characters)"
                            required
                            minLength={8}
                            style={inputStyle}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                        />
                    </div>

                    <SubmitButton>Create Account</SubmitButton>
                </form>

                {/* Footer */}
                <p
                    style={{
                        textAlign: "center",
                        fontSize: "0.8125rem",
                        color: "var(--muted-foreground)",
                        marginTop: "1.5rem",
                    }}
                >
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        style={{
                            color: "#818cf8",
                            textDecoration: "none",
                            fontWeight: 500,
                        }}
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
