import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { logout } from "@/actions/auth";
import { LayoutDashboard, User, Mail, CalendarDays, LogOut } from "lucide-react";

export default async function DashboardPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    const { user } = session;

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
                className="animate-fade-in"
                style={{
                    width: "100%",
                    maxWidth: "32rem",
                }}
            >
                {/* Header */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "2rem",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <div
                            style={{
                                width: "2.5rem",
                                height: "2.5rem",
                                borderRadius: "var(--radius)",
                                background: "rgba(99,102,241,0.15)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <LayoutDashboard size={18} style={{ color: "#818cf8" }} />
                        </div>
                        <h1 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Dashboard</h1>
                    </div>

                    <form action={logout}>
                        <button
                            type="submit"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                padding: "0.5rem 1rem",
                                background: "var(--card)",
                                color: "var(--muted-foreground)",
                                border: "1px solid var(--border)",
                                borderRadius: "var(--radius)",
                                cursor: "pointer",
                                fontSize: "0.8125rem",
                                fontWeight: 500,
                                transition: "all 0.2s",
                            }}
                        >
                            <LogOut size={14} />
                            Sign out
                        </button>
                    </form>
                </div>

                {/* User card */}
                <div
                    className="glass glow"
                    style={{
                        padding: "2rem",
                        borderRadius: "calc(var(--radius) + 4px)",
                    }}
                >
                    {/* Avatar */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            marginBottom: "2rem",
                            paddingBottom: "1.5rem",
                            borderBottom: "1px solid var(--border)",
                        }}
                    >
                        <div
                            style={{
                                width: "3.5rem",
                                height: "3.5rem",
                                borderRadius: "50%",
                                background:
                                    "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 700,
                                fontSize: "1.25rem",
                                color: "#fff",
                                flexShrink: 0,
                            }}
                        >
                            {user.name?.charAt(0).toUpperCase() ?? "U"}
                        </div>
                        <div>
                            <h2 style={{ fontWeight: 600, fontSize: "1.125rem" }}>
                                {user.name}
                            </h2>
                            <p
                                style={{
                                    color: "var(--muted-foreground)",
                                    fontSize: "0.8125rem",
                                }}
                            >
                                Authenticated via Credentials
                            </p>
                        </div>
                    </div>

                    {/* Info rows */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        {[
                            {
                                icon: <User size={16} style={{ color: "#818cf8" }} />,
                                label: "Name",
                                value: user.name,
                            },
                            {
                                icon: <Mail size={16} style={{ color: "#818cf8" }} />,
                                label: "Email",
                                value: user.email,
                            },
                            {
                                icon: <CalendarDays size={16} style={{ color: "#818cf8" }} />,
                                label: "Session",
                                value: "Active",
                            },
                        ].map((row) => (
                            <div
                                key={row.label}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "0.75rem 1rem",
                                    background: "rgba(39, 39, 42, 0.5)",
                                    borderRadius: "var(--radius)",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.625rem",
                                        color: "var(--muted-foreground)",
                                        fontSize: "0.8125rem",
                                    }}
                                >
                                    {row.icon}
                                    {row.label}
                                </div>
                                <span
                                    style={{
                                        fontSize: "0.875rem",
                                        fontWeight: 500,
                                    }}
                                >
                                    {row.value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Status badge */}
                <div
                    style={{
                        textAlign: "center",
                        marginTop: "1.5rem",
                    }}
                >
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.375rem",
                            padding: "0.25rem 0.75rem",
                            borderRadius: "9999px",
                            background: "rgba(34,197,94,0.1)",
                            border: "1px solid rgba(34,197,94,0.2)",
                            fontSize: "0.75rem",
                            color: "#4ade80",
                            fontWeight: 500,
                        }}
                    >
                        <span
                            style={{
                                width: "0.375rem",
                                height: "0.375rem",
                                borderRadius: "50%",
                                background: "#4ade80",
                            }}
                        />
                        Everything is working
                    </span>
                </div>
            </div>
        </div>
    );
}
