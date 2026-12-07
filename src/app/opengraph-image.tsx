import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Harsh Jadav — Software Engineer | Backend, FinTech & AI Systems";

const stack = ["TypeScript", "Python", "NestJS", "FastAPI", "PostgreSQL", "Cloudflare Workers"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #02080c 0%, #041521 55%, #030A0E 100%)",
          color: "#e6f3f9",
          fontFamily: "monospace",
          border: "2px solid rgba(0, 212, 255, 0.25)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 18px",
              borderRadius: "6px",
              border: "1px solid rgba(0, 212, 255, 0.35)",
              background: "rgba(0, 212, 255, 0.08)",
              fontSize: "20px",
              color: "#00D4FF",
              letterSpacing: "3px",
            }}
          >
            HARSH.OS // ENGINEER PROFILE
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "18px",
              color: "#00FF88",
              letterSpacing: "2px",
            }}
          >
            ● AVAILABLE FOR ROLES
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "74px", fontWeight: 800, color: "#00D4FF", lineHeight: 1 }}>
            Harsh Jadav
          </div>
          <div style={{ fontSize: "30px", color: "#cbd5e1", fontFamily: "sans-serif" }}>
            Software Engineer · Backend, FinTech Ledgers, Edge Platforms &amp; AI Systems
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1px solid rgba(0, 212, 255, 0.28)",
                  background: "rgba(0, 212, 255, 0.08)",
                  color: "#8ce9ff",
                  fontSize: "18px",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "20px", color: "#94a3b8" }}>Ahmedabad, India</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
