import { ArrowTrendingUp, ArrowPath, ChevronRight } from "../svgs";
import { useScrollReveal } from "../hooks/useScrollReveal";

const STATS = [
  { value: "3.2B+", label: "Records Processed" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "<50ms", label: "Avg Latency" },
  { value: "300+", label: "Integrations" },
];

export default function Hero() {
  const ref = useScrollReveal();

  const handleGetStarted = () => {
    const pricingSection = document.getElementById("pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleWatchDemo = () => {
    alert("Demo video coming soon! Check back for our product walkthrough.");
  };

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="reveal grid-bg scanlines"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "100px",
        paddingBottom: "6rem",
        position: "relative",
        overflow: "hidden",
        background: "#172836",
      }}
    >
      {/* ── BACKGROUND GLOWS & PARTICLES (FULLY PRESERVED) ── */}
      <div style={{
        position: "absolute",
        top: "15%",
        left: "50%",
        transform: "translateX(-50%)",
        width: "850px",
        height: "850px",
        background: "radial-gradient(circle, rgba(255,200,1,0.15) 0%, rgba(17,76,90,0.1) 40%, transparent 70%)",
        pointerEvents: "none",
        animation: "glowPulse 8s ease-in-out infinite",
      }} aria-hidden="true" />

      {/* Ambient Glow */}
      <div style={{
        position: "absolute",
        bottom: "-10%",
        right: "-5%",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(255,153,50,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} aria-hidden="true" />

      {/* Floating Background Rings */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        overflow: "hidden",
      }} aria-hidden="true">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: `${100 + i * 50}px`,
              height: `${100 + i * 50}px`,
              border: `1px solid rgba(255,200,1,${0.06 - i * 0.01})`,
              borderRadius: "50%",
              top: `${20 + i * 20}%`,
              right: `${10 - i * 5}%`,
              animation: `float ${15 + i * 5}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* ── MAIN CONTENT GRID LAYOUT ── */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "4rem 1.5rem 0", width: "100%", position: "relative", zIndex: 1 }}>
        
        <div style={{ 
          display: "flex", 
          flexDirection: "column",
          gap: "2rem",
          position: "relative"
        }}>
          
          <div style={{ maxWidth: "900px" }}>
            {/* Premium System Badge */}
            <div className="hero-badge" style={{ 
              marginBottom: "2.5rem", 
              display: "inline-flex", 
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(255, 153, 50, 0.08)",
              border: "1px solid rgba(255, 153, 50, 0.25)",
              color: "#FF9932",
              padding: "0.4rem 0.8rem",
              borderRadius: "20px",
              fontSize: "0.75rem",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              animation: "badgePop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)" 
            }}>
              <ArrowTrendingUp style={{ width: "0.875rem", height: "0.875rem" }} aria-hidden="true" />
              <span>Next-Gen AI Data Platform // SYSTEM_ONLINE</span>
            </div>

            {/* Typography Heading */}
            <h1 id="hero-heading" className="hero-title" style={{ 
              marginBottom: "1.75rem", 
              fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)",
              lineHeight: 1.1,
              fontWeight: 800,
              color: "#F1F6F4",
              letterSpacing: "-0.02em",
              animation: "titleReveal 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both" 
            }}>
              Automate the<br />
              <span className="accent" style={{
                background: "linear-gradient(90deg, #FFC801 0%, #FF9932 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>intelligence</span><br />
              layer.
            </h1>

            {/* Description Subtitle */}
            <p className="hero-subtitle" style={{ 
              marginBottom: "3rem", 
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              lineHeight: 1.6,
              color: "rgba(217,232,226,0.8)",
              maxWidth: "640px",
              animation: "subtitleReveal 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both" 
            }}>
              NeuralFlow transforms raw, fragmented data into orchestrated intelligence pipelines — shipping production-grade automation workflows in minutes, not months.
            </p>

            {/* Core Action Call buttons */}
            <div style={{ 
              display: "flex", 
              gap: "1.25rem", 
              flexWrap: "wrap", 
              marginBottom: "4rem", 
              animation: "ctaReveal 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both" 
            }}>
              <button 
                className="btn-primary" 
                onClick={handleGetStarted}
                style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "0.5rem", 
                  cursor: "pointer",
                  background: "#FFC801",
                  color: "#172836",
                  border: "none",
                  padding: "0.8rem 1.75rem",
                  borderRadius: "8px",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  boxShadow: "0 4px 14px rgba(255,200,1,0.2)"
                }} 
                aria-label="Start your free trial"
              >
                Get Started Free
                <ChevronRight style={{ width: "1rem", height: "1rem" }} aria-hidden="true" />
              </button>

              <button 
                className="btn-secondary" 
                onClick={handleWatchDemo}
                style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "0.5rem", 
                  cursor: "pointer",
                  background: "rgba(217,232,226,0.05)",
                  color: "#D9E8E2",
                  border: "1px solid rgba(217,232,226,0.15)",
                  padding: "0.8rem 1.75rem",
                  borderRadius: "8px",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  fontFamily: "'JetBrains Mono', monospace"
                }} 
                aria-label="Watch product walkthrough demo video"
              >
                <ArrowPath style={{ width: "1rem", height: "1rem" }} aria-hidden="true" />
                Watch Demo
              </button>
            </div>

            {/* Industrial Metrics Metrics Matrix Row */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "2rem",
              borderTop: "1px solid rgba(217,232,226,0.1)",
              paddingTop: "2.5rem",
            }} className="hero-stats-matrix">
              {STATS.map((s, idx) => (
                <div key={s.label} className="hero-stat" style={{ animation: `statReveal 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.4 + idx * 0.05}s both` }}>
                  <span className="hero-stat-value" style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "1.75rem",
                    fontWeight: 700,
                    color: "#FFC801",
                    display: "block",
                    marginBottom: "0.25rem"
                  }}>{s.value}</span>
                  <span className="hero-stat-label" style={{
                    fontSize: "0.75rem",
                    color: "rgba(217,232,226,0.4)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    fontFamily: "'JetBrains Mono', monospace"
                  }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating Live Terminal Window Block */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "0",
              top: "5%",
              width: "360px",
              height: "280px",
              background: "rgba(23,43,54,0.95)",
              border: "1px solid rgba(255,200,1,0.2)",
              borderRadius: "8px",
              padding: "1.5rem",
              boxShadow: "0 25px 60px rgba(0,0,0,0.6), 0 0 40px rgba(255,200,1,0.08)",
              backdropFilter: "blur(12px)",
              animation: "terminalFloat 4s ease-in-out infinite",
              overflow: "hidden",
            }}
            className="hidden-mobile-terminal"
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: "#D9E8E2", lineHeight: 1.8 }}>
              <div style={{ color: "#FF9932", marginBottom: "0.5rem" }}>$ neural train --model=flow-v4</div>
              <div>Loading pipeline encoder matrices...</div>
              <div style={{ marginTop: "1rem", color: "#FFC801" }}>✓ 3.2B records processed</div>
              <div style={{ color: "#FFC801" }}>✓ Latency: 47ms stable</div>
              <div style={{ color: "#FFC801" }}>✓ Accuracy: 99.97% score</div>
              <div style={{ color: "rgba(217,232,226,0.3)", marginTop: "0.5rem" }}>[Cluster process sequence ready]</div>
            </div>
          </div>

        </div>

        {/* ── PURE INTERACTIVE VECTOR CHART SVG DASHBOARD MOCKUP (IMAGE FIX) ── */}
        <div style={{
          marginTop: "5rem",
          position: "relative",
          borderRadius: "16px",
          border: "1px solid rgba(255,200,1,0.25)",
          background: "rgba(23,43,54,0.6)",
          padding: "8px",
          boxShadow: "0 35px 80px rgba(0,0,0,0.6), 0 0 60px rgba(17,76,90,0.3)",
          backdropFilter: "blur(12px)",
          animation: "imageReveal 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s both",
        }}>
          {/* Header Bar Controls */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.75rem 1.25rem",
            borderBottom: "1px solid rgba(217,232,226,0.08)",
            background: "rgba(17,76,90,0.2)",
            borderRadius: "12px 12px 0 0"
          }}>
            <div style={{ display: "flex", gap: "6px" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FF9932", display: "inline-block" }}></span>
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FFC801", display: "inline-block" }}></span>
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "rgba(217,232,226,0.2)", display: "inline-block" }}></span>
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "rgba(217,232,226,0.45)", letterSpacing: "0.12em" }}>
              NEURAL_LIVE_ANALYTICS_MESH // PRODUCTION_ACTIVE
            </span>
            <div style={{ width: "32px" }}></div>
          </div>

          {/* HIGH CONVERTING CORE CHART SCHEMATIC SVG IMPLEMENTATION */}
          <div style={{ padding: "2rem", background: "rgba(15,28,36,0.7)", borderRadius: "0 0 12px 12px" }}>
            <svg viewBox="0 0 900 360" width="100%" height="auto" style={{ display: "block" }}>
              {/* Grid Lines */}
              <line x1="50" y1="50" x2="850" y2="50" stroke="rgba(217,232,226,0.04)" strokeDasharray="4 4" />
              <line x1="50" y1="120" x2="850" y2="120" stroke="rgba(217,232,226,0.04)" strokeDasharray="4 4" />
              <line x1="50" y1="190" x2="850" y2="190" stroke="rgba(217,232,226,0.04)" strokeDasharray="4 4" />
              <line x1="50" y1="260" x2="850" y2="260" stroke="rgba(217,232,226,0.04)" strokeDasharray="4 4" />
              <line x1="50" y1="310" x2="850" y2="310" stroke="rgba(217,232,226,0.1)" />

              {/* Chart Coordinates Data Trend 1 (Neural Matrix Inference Network) */}
              <path
                d="M 50 280 Q 150 230 250 140 T 450 160 T 650 70 T 850 45"
                fill="none"
                stroke="url(#gradient-accent)"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ animation: "dashProgress 2s ease-out forwards" }}
              />

              {/* Chart Coordinates Data Trend 2 (Secondary Pipeline Engine Balance) */}
              <path
                d="M 50 300 Q 180 280 280 210 T 500 190 T 700 150 T 850 110"
                fill="none"
                stroke="rgba(17,76,90,0.6)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />

              {/* Chart Nodes Glow Indicators */}
              <circle cx="250" cy="140" r="6" fill="#FFC801" stroke="#172836" strokeWidth="2" />
              <circle cx="650" cy="70" r="6" fill="#FF9932" stroke="#172836" strokeWidth="2" />
              <circle cx="850" cy="45" r="7" fill="#FFC801" />

              {/* High-Tech Custom Gradients Definition Container */}
              <defs>
                <linearGradient id="gradient-accent" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF9932" />
                  <stop offset="100%" stopColor="#FFC801" />
                </linearGradient>
              </defs>

              {/* Graphic Labels Text Layers */}
              <text x="60" y="40" fill="rgba(217,232,226,0.3)" fontFamily="'JetBrains Mono', monospace" fontSize="11">INFERENCE RATE MAX</text>
              <text x="60" y="335" fill="rgba(217,232,226,0.3)" fontFamily="'JetBrains Mono', monospace" fontSize="11">01_CONCURRENT_SPRINT</text>
              <text x="400" y="335" fill="rgba(217,232,226,0.3)" fontFamily="'JetBrains Mono', monospace" fontSize="11">02_SEQUENCE_ORCHESTRATION</text>
              <text x="750" y="335" fill="rgba(217,232,226,0.4)" fontFamily="'JetBrains Mono', monospace" fontSize="11">STATUS: STABLE_</text>
            </svg>
          </div>
        </div>

      </div>

      {/* ── STYLES SYSTEM TRANSITIONS ── */}
      <style>{`
        @keyframes glowPulse {
          0%, 100% { opacity: 1; transform: translate(-50%, 0); }
          50% { opacity: 0.85; transform: translate(-50%, -15px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(3deg); }
        }

        @keyframes badgePop {
          from { opacity: 0; transform: scale(0.85) translateY(-10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes titleReveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes subtitleReveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes ctaReveal {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes statReveal {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes terminalFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }

        @keyframes imageReveal {
          from { opacity: 0; transform: translateY(40px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (min-width: 640px) {
          .hero-stats-matrix {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }

        @media (max-width: 1120px) {
          .hidden-mobile-terminal {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}