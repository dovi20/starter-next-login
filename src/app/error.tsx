"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "100dvh",
                gap: "1.5rem",
                padding: "2rem",
                background: "var(--background)",
                color: "var(--foreground)",
            }}
        >
            <AlertTriangle size={48} style={{ color: "var(--destructive)" }} />

            <div style={{ textAlign: "center" }}>
                <h2
                    style={{
                        fontSize: "1.5rem",
                        fontWeight: 600,
                        marginBottom: "0.5rem",
                    }}
                >
                    Something went wrong
                </h2>
                <p
                    style={{
                        color: "var(--muted-foreground)",
                        maxWidth: "28rem",
                    }}
                >
                    {error.message || "An unexpected error occurred. Please try again."}
                </p>
            </div>

            <button
                onClick={reset}
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.75rem 1.5rem",
                    background: "var(--primary)",
                    color: "var(--primary-foreground)",
                    borderRadius: "var(--radius)",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    transition: "opacity 0.2s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
                <RotateCcw size={16} />
                Try again
            </button>
        </div>
    );
}
