import { useState, useEffect, useRef, useCallback } from "react";
import { FEATURES } from "../data/features";
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  ArrowTrendingUp, ChartPie, CogTooth, LinkSolid,
  CubeSolid, Search, ChevronDown,
} from "../svgs";

const ICON_MAP = {
  ArrowTrendingUp,
  ChartPie,
  CogTooth,
  LinkSolid,
  CubeSolid,
  Search,
};

const MOBILE_BREAKPOINT = 768;

// ── Bento Card ──────────────────────────────────────────────────────────────

function BentoCard({ feature, isActive, onActivate }) {
  const Icon = ICON_MAP[feature.icon];
  return (
    <article
      className={`bento-card${feature.wide ? " wide" : ""}${feature.tall ? " tall" : ""}${isActive ? " active" : ""}`}
      onMouseEnter={() => onActivate(feature.id)}
      onFocus={() => onActivate(feature.id)}
      tabIndex={0}
      aria-label={feature.title}
      role="button"
      style={{
        position: "relative",
        overflow: "hidden",
        transition: "all 400ms cubic-bezier(0.25, 1, 0.5, 1)",
        cursor: "pointer",
        background: isActive ? "rgba(23,43,54,0.85)" : "rgba(19,33,43,0.4)",
        border: isActive ? "1px solid #FFC801" : "1px solid rgba(217,232,226,0.08)",
        boxShadow: isActive ? "0 20px 40px rgba(0,0,0,0.4), 0 0 25px rgba(255,200,1,0.06)" : "none",
        transform: isActive ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {/* Premium Tech Grid / Laser Ambient line on Active state */}
      {isActive && (
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, #FF9932, #FFC801, transparent)",
          animation: "laserTrack 2s linear infinite"
        }} />
      )}

      {/* Cyber Background Particle Layer */}
      <div style={{
        position: "absolute",
        bottom: "-20px",
        right: "-20px",
        width: "120px",
        height: "120px",
        background: isActive ? "radial-gradient(circle, rgba(255,200,1,0.08) 0%, transparent 70%)" : "transparent",
        transition: "background 400ms ease",
        pointerEvents: "none"
      }} />

      {Icon && (
        <div style={{ 
          color: isActive ? "#FFC801" : "#D9E8E2", 
          transition: "color 300ms ease",
          transform: isActive ? "scale(1.05)" : "scale(1)"
        }}>
          <Icon className="bento-icon" aria-hidden="true" />
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem", position: "relative", zIndex: 2 }}>
        <h3 className="bento-title" style={{ margin: 0, color: isActive ? "#F1F6F4" : "rgba(241,246,244,0.9)" }}>{feature.title}</h3>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.6rem",
          padding: "0.15rem 0.5rem",
          background: "rgba(255,153,50,0.12)",
          border: "1px solid rgba(255,153,50,0.25)",
          color: "#FF9932",
          letterSpacing: "0.08em",
          flexShrink: 0,
          textTransform: "uppercase",
          fontWeight: 600,
        }}>{feature.tag}</span>
      </div>
      <p className="bento-desc" style={{ 
        color: isActive ? "rgba(217,232,226,0.9)" : "rgba(217,232,226,0.6)",
        transition: "color 300ms ease",
        position: "relative",
        zIndex: 2
      }}>{feature.description}</p>
    </article>
  );
}

// ── Accordion Item ───────────────────────────────────────────────────────────

function AccordionItem({ feature, isOpen, onToggle }) {
  const Icon = ICON_MAP[feature.icon];
  const contentRef = useRef(null);

  return (
    <div className="accordion-item" style={{
      borderBottom: "1px solid rgba(217,232,226,0.06)",
      background: isOpen ? "rgba(17,76,90,0.08)" : "transparent",
      transition: "background 300ms ease"
    }}>
      <button
        className={`accordion-trigger${isOpen ? " active" : ""}`}
        onClick={() => onToggle(feature.id)}
        aria-expanded={isOpen}
        aria-controls={`acc-content-${feature.id}`}
        id={`acc-trigger-${feature.id}`}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.25rem",
          background: "none",
          border: "none",
          cursor: "pointer",
          outline: "none"
        }}
      >
        <span className="accordion-trigger-title" style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          color: isOpen ? "#FFC801" : "#D9E8E2",
          fontWeight: isOpen ? 600 : 500,
          transition: "color 250ms ease"
        }}>
          {Icon && <Icon className="accordion-icon-wrap" aria-hidden="true" style={{ width: "1.25rem", height: "1.25rem" }} />}
          <span style={{ fontSize: "0.95rem" }}>{feature.title}</span>
        </span>
        <ChevronDown className={`accordion-chevron${isOpen ? " open" : ""}`} aria-hidden="true" style={{
          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          color: isOpen ? "#FFC801" : "rgba(217,232,226,0.4)"
        }} />
      </button>

      <div
        id={`acc-content-${feature.id}`}
        role="region"
        aria-labelledby={`acc-trigger-${feature.id}`}
        className={`accordion-content${isOpen ? " open" : ""}`}
        ref={contentRef}
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : "0px",
          overflow: "hidden",
          transition: "max-height 350ms cubic-bezier(0.4, 0, 0.2, 1)"
        }}
      >
        <div className="accordion-content-inner" style={{ padding: "0 1.25rem 1.5rem 3.25rem" }}>
          <span style={{
            display: "inline-block",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.6rem",
            padding: "0.15rem 0.5rem",
            background: "rgba(255,153,50,0.12)",
            border: "1px solid rgba(255,153,50,0.25)",
            color: "#FF9932",
            letterSpacing: "0.08em",
            marginBottom: "0.75rem",
            textTransform: "uppercase",
            fontWeight: 600,
          }}>{feature.tag}</span>
          <p className="bento-desc" style={{ color: "rgba(217,232,226,0.75)", fontSize: "0.9rem", lineHeight: 1.5, margin: 0 }}>
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function BentoFeatures() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= MOBILE_BREAKPOINT : false
  );

  const ref = useScrollReveal();
  const resizeTimerRef = useRef(null);

  const handleResize = useCallback(() => {
    const nowMobile = window.innerWidth <= MOBILE_BREAKPOINT;
    
    if (nowMobile !== isMobile) {
      setIsMobile(nowMobile);
    }
  }, [isMobile]);

  useEffect(() => {
    const debouncedResize = () => {
      clearTimeout(resizeTimerRef.current);
      resizeTimerRef.current = setTimeout(() => {
        handleResize();
      }, 100);
    };

    window.addEventListener("resize", debouncedResize, { passive: true });
    return () => {
      window.removeEventListener("resize", debouncedResize);
      clearTimeout(resizeTimerRef.current);
    };
  }, [handleResize]);

  const handleBentoActivate = (id) => setActiveIndex(id);

  const handleAccordionToggle = (id) => {
    setActiveIndex((prev) => (prev === id ? -1 : id));
  };

  return (
    <section
      id="features"
      ref={ref}
      aria-labelledby="features-heading"
      className="reveal"
      style={{ 
        padding: "8rem 0",
        position: "relative",
        background: "#12202b",
        overflow: "hidden"
      }}
    >
      {/* Mesh Glow Background Pattern Matrix */}
      <div style={{
        position: "absolute",
        top: "-10%",
        right: "-5%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(17,76,90,0.15) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 1
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 2 }}>
        {/* Section Header */}
        <header style={{ marginBottom: "4.5rem", position: "relative" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "rgba(255, 200, 1, 0.06)",
            border: "1px solid rgba(255, 200, 1, 0.18)",
            color: "#FFC801",
            padding: "0.35rem 0.75rem",
            borderRadius: "4px",
            fontSize: "0.7rem",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: "1.25rem"
          }}>
            <ArrowTrendingUp style={{ width: "0.75rem", height: "0.75rem" }} />
            <span>Core Capabilities</span>
          </div>
          
          <h2 id="features-heading" className="section-title" style={{ 
            marginBottom: "1.25rem",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            lineHeight: 1.15,
            fontWeight: 800,
            color: "#F1F6F4"
          }}>
            Built for the data<br />teams of tomorrow.
          </h2>
          <p className="section-desc" style={{ 
            maxWidth: "520px",
            color: "rgba(217,232,226,0.7)",
            fontSize: "1.05rem",
            lineHeight: 1.6
          }}>
            Six production-hardened modules. One coherent platform. Zero vendor lock-in.
          </p>
        </header>

        {/* Desktop: Bento Grid View Component Layout */}
        <div
          className="bento-grid"
          role="list"
          aria-label="Platform features grid"
        >
          {FEATURES.map((feature) => (
            <BentoCard
              key={feature.id}
              feature={feature}
              isActive={activeIndex === feature.id}
              onActivate={handleBentoActivate}
            />
          ))}
        </div>

        {/* Mobile: Accordion Dropdown Selector Components */}
        <div
          className="accordion-list"
          role="list"
          aria-label="Platform features list"
          style={{
            border: "1px solid rgba(217,232,226,0.08)",
            background: "rgba(23,43,54,0.4)",
            borderRadius: "8px",
            overflow: "hidden"
          }}
        >
          {FEATURES.map((feature) => (
            <AccordionItem
              key={feature.id}
              feature={feature}
              isOpen={activeIndex === feature.id}
              onToggle={handleAccordionToggle}
            />
          ))}
        </div>
      </div>

      {/* Embedded High Performance Styles Transitions Vector System */}
      <style>{`
        @keyframes laserTrack {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
}