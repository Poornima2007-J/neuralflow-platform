const LOGOS = [
  "Stripe", "Notion", "Vercel", "Linear", "Figma", "Supabase",
  "PlanetScale", "Clerk", "Resend", "Loom", "Retool", "Segment",
];

export default function LogoTicker() {
  const doubled = [...LOGOS, ...LOGOS]; // seamless loop

  return (
    <section aria-label="Trusted by leading companies" style={{ padding: "3rem 0", borderTop: "1px solid rgba(217,232,226,0.06)", borderBottom: "1px solid rgba(217,232,226,0.06)" }}>
      <p style={{
        textAlign: "center",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.7rem",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "rgba(217,232,226,0.35)",
        marginBottom: "1.5rem",
      }}>
        Trusted by teams at
      </p>
      <div className="ticker-wrap">
        <div className="ticker-track" aria-hidden="true">
          {doubled.map((name, i) => (
            <span key={i} className="ticker-logo">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
