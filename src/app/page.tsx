import Link from "next/link";
import { auth } from "@/auth";
import { LogIn, UserPlus, LayoutDashboard, Zap, Shield, Database } from "lucide-react";

export default async function HomePage() {
  const session = await auth();

  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background gradient orbs */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "40rem",
          height: "40rem",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-20%",
          right: "-10%",
          width: "35rem",
          height: "35rem",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Main content */}
      <div
        className="animate-fade-in"
        style={{
          textAlign: "center",
          maxWidth: "48rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.375rem 1rem",
            borderRadius: "9999px",
            background: "rgba(99,102,241,0.1)",
            border: "1px solid rgba(99,102,241,0.2)",
            fontSize: "0.8rem",
            color: "#818cf8",
            fontWeight: 500,
            marginBottom: "2rem",
          }}
        >
          <Zap size={14} />
          Next.js 15 + Auth.js v5 + Drizzle + Neon
        </div>

        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: "1.5rem",
            letterSpacing: "-0.03em",
          }}
        >
          Your{" "}
          <span className="gradient-text">Go-To</span>
          <br />
          Starter Kit
        </h1>

        <p
          style={{
            fontSize: "1.125rem",
            color: "var(--muted-foreground)",
            maxWidth: "32rem",
            margin: "0 auto 3rem",
            lineHeight: 1.7,
          }}
        >
          Production-ready authentication, database integration, and a
          beautiful dark UI — all wired up and ready to ship.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "4rem",
          }}
        >
          {session ? (
            <Link
              href="/dashboard"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.875rem 2rem",
                background: "var(--primary)",
                color: "var(--primary-foreground)",
                borderRadius: "var(--radius)",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9375rem",
                transition: "all 0.2s",
              }}
            >
              <LayoutDashboard size={18} />
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/register"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.875rem 2rem",
                  background: "var(--primary)",
                  color: "var(--primary-foreground)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  transition: "all 0.2s",
                }}
              >
                <UserPlus size={18} />
                Get Started
              </Link>
              <Link
                href="/login"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.875rem 2rem",
                  background: "var(--card)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  border: "1px solid var(--border)",
                  transition: "all 0.2s",
                }}
              >
                <LogIn size={18} />
                Sign In
              </Link>
            </>
          )}
        </div>

        {/* Feature cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))",
            gap: "1rem",
            maxWidth: "48rem",
          }}
        >
          {[
            {
              icon: <Shield size={22} style={{ color: "#818cf8" }} />,
              title: "Auth.js v5",
              desc: "Edge-compatible authentication with credentials provider",
            },
            {
              icon: <Database size={22} style={{ color: "#818cf8" }} />,
              title: "Drizzle + Neon",
              desc: "Type-safe ORM with serverless PostgreSQL via HTTP",
            },
            {
              icon: <Zap size={22} style={{ color: "#818cf8" }} />,
              title: "Server Actions",
              desc: "Zod-validated logic — no API routes needed",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="glass"
              style={{
                padding: "1.5rem",
                borderRadius: "var(--radius)",
                textAlign: "left",
              }}
            >
              <div style={{ marginBottom: "0.75rem" }}>{f.icon}</div>
              <h3
                style={{
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  marginBottom: "0.375rem",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  color: "var(--muted-foreground)",
                  fontSize: "0.8125rem",
                  lineHeight: 1.5,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
