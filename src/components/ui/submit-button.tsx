"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

interface SubmitButtonProps {
    children: React.ReactNode;
    className?: string;
}

export function SubmitButton({ children, className }: SubmitButtonProps) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className={className}
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                width: "100%",
                padding: "0.75rem 1.5rem",
                background: pending ? "var(--muted)" : "var(--primary)",
                color: "var(--primary-foreground)",
                borderRadius: "var(--radius)",
                border: "none",
                cursor: pending ? "not-allowed" : "pointer",
                fontWeight: 600,
                fontSize: "0.875rem",
                transition: "all 0.2s ease",
                opacity: pending ? 0.7 : 1,
            }}
            onMouseOver={(e) => {
                if (!pending) e.currentTarget.style.opacity = "0.9";
            }}
            onMouseOut={(e) => {
                if (!pending) e.currentTarget.style.opacity = "1";
            }}
        >
            {pending && <Loader2 size={16} className="animate-spin" />}
            {children}
        </button>
    );
}
