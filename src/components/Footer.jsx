import { LinkIcon, ArrowTrendingUp } from "../svgs";

const LINKS = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Developers: ["Documentation", "API Reference", "SDKs", "Status"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy", "Terms", "Security", "Cookies"],
};

export default function Footer() {
  return (
    <footer style={{ padding: "4rem 0 2rem" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr repeat(4, auto)",
          gap: "3rem",
          marginBottom: "3rem",
        }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <a href="/" aria-label="NeuralFlow home" style={{ textDecoration: "none", display: "inline-block", marginBottom: "1rem" }}>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: "1.25rem",
                color: "#FFC801",
              }}>
                neural<span style={{ color: "#F1F6F4" }}>flow</span>
              </span>
            </a>
            <p style={{ fontSize: "0.85rem", color: "#D9E8E2", lineHeight: 1.6, maxWidth: "240px", marginBottom: "1.25rem" }}>
              The AI-native data automation platform built for scale.
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              <a href="#" aria-label="NeuralFlow on GitHub" style={{ color: "#D9E8E2", transition: "color 150ms ease-out" }}
                onMouseEnter={e => e.target.style.color = "#FFC801"}
                onMouseLeave={e => e.target.style.color = "#D9E8E2"}
              >
                <LinkIcon style={{ width: "1.25rem", height: "1.25rem" }} />
              </a>
              <a href="#" aria-label="NeuralFlow on X/Twitter" style={{ color: "#D9E8E2", transition: "color 150ms ease-out" }}
                onMouseEnter={e => e.target.style.color = "#FFC801"}
                onMouseLeave={e => e.target.style.color = "#D9E8E2"}
              >
                <ArrowTrendingUp style={{ width: "1.25rem", height: "1.25rem" }} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([section, items]) => (
            <nav key={section} aria-label={`${section} links`}>
              <h3 style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#FF9932",
                marginBottom: "1rem",
                fontWeight: 600,
              }}>{section}</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      style={{
                        fontSize: "0.875rem",
                        color: "#D9E8E2",
                        textDecoration: "none",
                        transition: "color 150ms ease-out",
                      }}
                      onMouseEnter={e => e.currentTarget.style.color = "#FFC801"}
                      onMouseLeave={e => e.currentTarget.style.color = "#D9E8E2"}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(217,232,226,0.08)",
          paddingTop: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}>
          <p style={{ fontSize: "0.8rem", color: "rgba(217,232,226,0.4)", fontFamily: "'JetBrains Mono', monospace" }}>
            © 2026 NeuralFlow, Inc. All rights reserved.
          </p>
          <p style={{ fontSize: "0.8rem", color: "rgba(217,232,226,0.4)", fontFamily: "'JetBrains Mono', monospace" }}>
            Built with precision · Deployed with confidence
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
