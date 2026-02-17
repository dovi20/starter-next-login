"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Mail, Lock, LogIn } from "lucide-react";
import { login } from "@/actions/auth";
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

export default function LoginPage() {
    const router = useRouter();
    const [state, formAction] = useActionState(login, undefined);

    useEffect(() => {
        if (!state) return;
        if (state.success) {
            toast.success("Logged in successfully!");
            router.push("/dashboard");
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
                        <LogIn size={22} style={{ color: "#818cf8" }} />
                    </div>
                    <h1
                        style={{
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            marginBottom: "0.375rem",
                        }}
                    >
                        Welcome back
                    </h1>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
                        Sign in to your account
                    </p>
                </div>

                {/* Form */}
                <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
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
                            onFocus={(e) =>
                                (e.currentTarget.style.borderColor = "var(--primary)")
                            }
                            onBlur={(e) =>
                                (e.currentTarget.style.borderColor = "var(--border)")
                            }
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
                            placeholder="Password"
                            required
                            style={inputStyle}
                            onFocus={(e) =>
                                (e.currentTarget.style.borderColor = "var(--primary)")
                            }
                            onBlur={(e) =>
                                (e.currentTarget.style.borderColor = "var(--border)")
                            }
                        />
                    </div>

                    <SubmitButton>Sign In</SubmitButton>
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
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/register"
                        style={{
                            color: "#818cf8",
                            textDecoration: "none",
                            fontWeight: 500,
                        }}
                    >
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}
