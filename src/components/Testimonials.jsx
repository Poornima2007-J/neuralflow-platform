import { useScrollReveal } from "../hooks/useScrollReveal";

const TESTIMONIALS = [
  {
    quote:
      "NeuralFlow cut our data pipeline setup from 3 weeks to half a day. The visual workflow builder alone saved our team countless engineering hours.",
    author: "Priya Nair",
    role: "Head of Data, Groww",
    initials: "PN",
  },
  {
    quote:
      "The currency-aware pricing is exactly what global SaaS teams need. But it's the ML inference speed that keeps us here — truly sub-50ms on complex queries.",
    author: "Marcus T.",
    role: "CTO, Orbital Labs",
    initials: "MT",
  },
  {
    quote:
      "We migrated off three separate tools onto NeuralFlow in a single sprint. The connector mesh is genuinely comprehensive — even our legacy Oracle DB connected first try.",
    author: "Sara Kim",
    role: "Platform Engineer, Ramp",
    initials: "SK",
  },
];

export default function Testimonials() {
  const ref = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="testimonials-heading"
      className="reveal"
      style={{ padding: "6rem 0" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        <header style={{ marginBottom: "3rem" }}>
          <p className="section-label">Social Proof</p>
          <h2 id="testimonials-heading" className="section-title">
            What builders<br />are saying.
          </h2>
        </header>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}>
          {TESTIMONIALS.map((t) => (
            <figure key={t.author} className="testimonial-card">
              {/* Stars */}
              <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1rem" }} aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FFC801" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <blockquote className="testimonial-quote">
                "{t.quote}"
              </blockquote>

              <figcaption style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{
                  width: "36px",
                  height: "36px",
                  background: "linear-gradient(135deg, #FFC801, #FF9932)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "#172B36",
                  flexShrink: 0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <p className="testimonial-author">{t.author}</p>
                  <p className="testimonial-role">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
