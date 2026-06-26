import { useState, useEffect } from "react";
import { Search, XMark } from "../svgs";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu when link is clicked
  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleSignIn = () => {
    alert("Sign in page coming soon! For now, start your free trial.");
  };

  const handleStartFree = () => {
    const pricingSection = document.getElementById("pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      role="banner"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        borderBottom: scrolled ? "1px solid rgba(217,232,226,0.1)" : "1px solid transparent",
        background: scrolled ? "rgba(23, 43, 54, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        transition: "background 300ms cubic-bezier(0.4, 0, 0.2, 1), border-color 300ms cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 300ms cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "70px" }}>
          {/* Logo */}
          <a href="/" aria-label="NeuralFlow home" style={{ textDecoration: "none", zIndex: 101, position: "relative" }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "1.3rem",
              background: "linear-gradient(135deg, #FFC801, #FF9932)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "0.08em",
            }}>
              neural<span style={{ color: "#F1F6F4" }}>flow</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" style={{ display: "flex", gap: "3rem", alignItems: "center" }}
            className="hidden-mobile">
            <a href="#features" className="nav-link">Features</a>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#" className="nav-link" style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <Search style={{ width: "0.875rem", height: "0.875rem" }} aria-hidden="true" />
              Docs
            </a>
          </nav>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }} className="hidden-mobile">
            <button 
              className="btn-secondary" 
              onClick={handleSignIn}
              style={{ padding: "0.6rem 1.25rem", fontSize: "0.85rem", cursor: "pointer" }} 
              aria-label="Sign In"
            >
              Sign In
            </button>
            <button 
              className="btn-primary" 
              onClick={handleStartFree}
              style={{ fontSize: "0.85rem", cursor: "pointer" }}
            >
              Start Free
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="mobile-only"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#D9E8E2", padding: "0.5rem", zIndex: 101, position: "relative" }}
          >
            {menuOpen
              ? <XMark style={{ width: "1.5rem", height: "1.5rem" }} aria-hidden="true" />
              : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            }
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            style={{
              borderTop: "1px solid rgba(217,232,226,0.08)",
              padding: "1.5rem 0 2rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              animation: "slideDown 300ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <a href="#features" className="nav-link" onClick={handleNavClick}>Features</a>
            <a href="#pricing" className="nav-link" onClick={handleNavClick}>Pricing</a>
            <a href="#about" className="nav-link" onClick={handleNavClick}>About</a>
            <a href="#" className="nav-link" onClick={handleNavClick}>Docs</a>
            <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
              <button 
                className="btn-secondary" 
                onClick={() => { handleSignIn(); handleNavClick(); }}
                style={{ flex: 1, padding: "0.6rem 1rem", cursor: "pointer" }}
              >
                Sign In
              </button>
              <button 
                className="btn-primary" 
                onClick={() => { handleStartFree(); handleNavClick(); }}
                style={{ flex: 1, cursor: "pointer" }}
              >
                Start Free
              </button>
            </div>
          </nav>
        )}
      </div>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
}
