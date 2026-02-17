import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "100dvh",
                background: "var(--background)",
            }}
        >
            <Loader2
                size={40}
                className="animate-spin"
                style={{ color: "var(--primary)" }}
            />
        </div>
    );
}
