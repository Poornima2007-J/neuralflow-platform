import { useState, useRef, useEffect, useCallback } from "react";
import { PRICING_MATRIX, computePrice } from "../data/pricing";
import { CheckIcon } from "../svgs";
import { useScrollReveal } from "../hooks/useScrollReveal";

const CURRENCIES = Object.keys(PRICING_MATRIX.tariffs);

// ── Isolated Price Display ───────────────────────────────────────────────────
// This component writes directly to DOM text nodes on currency/billing change.
// Zero React re-renders during updates — state isolation at its finest.

function IsolatedPrice({ tier, billingRef, currencyRef }) {
  const symbolRef = useRef(null);
  const amountRef = useRef(null);
  const noteRef = useRef(null);

  const update = useCallback(() => {
    const isAnnual = billingRef.current;
    const currency = currencyRef.current;
    const { symbol, amount } = computePrice(tier, currency, isAnnual);

    // Direct DOM text node mutation — zero React component re-render
    if (symbolRef.current) {
      symbolRef.current.textContent = symbol;
    }
    if (amountRef.current) {
      // Smooth number transition via CSS
      amountRef.current.classList.add("price-updating");
      setTimeout(() => {
        amountRef.current.textContent = amount.toLocaleString();
        amountRef.current.classList.remove("price-updating");
      }, 100);
    }
    if (noteRef.current) {
      noteRef.current.textContent = isAnnual
        ? `Billed annually · Save 20%`
        : "Billed monthly";
    }
  }, [tier, billingRef, currencyRef]);

  // Subscribe to imperative update signals
  useEffect(() => {
    // Initial render
    update();

    // Parent dispatches this custom event on controls change
    const handler = () => update();
    window.addEventListener("pricing:update", handler);
    return () => window.removeEventListener("pricing:update", handler);
  }, [update]);

  return (
    <>
      <div className="pricing-price-wrap">
        <span className="pricing-currency" ref={symbolRef} aria-label="Currency symbol" />
        <span className="pricing-amount" ref={amountRef} aria-label="Price" />
        <span className="pricing-period">/mo</span>
      </div>
      <p className="pricing-annual-note" ref={noteRef} />
    </>
  );
}

// ── Pricing Card ─────────────────────────────────────────────────────────────
// Wrapped in React.memo — will NOT re-render when parent state changes

import { memo } from "react";

const PricingCard = memo(function PricingCard({ tier, billingRef, currencyRef }) {
  return (
    <article
      className={`pricing-card${tier.featured ? " featured" : ""}`}
      aria-label={`${tier.name} plan`}
    >
      <p className="pricing-tier-name">{tier.name}</p>
      <IsolatedPrice tier={tier} billingRef={billingRef} currencyRef={currencyRef} />
      <p style={{ fontSize: "0.85rem", color: "#D9E8E2", marginBottom: "1.5rem", lineHeight: 1.6 }}>
        {tier.description}
      </p>
      <div className="pricing-divider" />
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem" }}>
        {tier.features.map((f) => (
          <li key={f} className="pricing-feature">
            <CheckIcon className="pricing-feature-check" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
      <button
        className={tier.featured ? "btn-primary" : "btn-secondary"}
        onClick={() => alert(`${tier.name} plan selected! Checkout coming soon.`)}
        style={{ width: "100%", cursor: "pointer" }}
        aria-label={`${tier.cta} — ${tier.name} plan`}
      >
        {tier.cta}
      </button>
    </article>
  );
});

// ── Main Pricing Section ──────────────────────────────────────────────────────

export default function Pricing() {
  // Refs hold mutable state — no state setter = no re-render of parent or cards
  const billingRef = useRef(false);    // false = monthly, true = annual
  const currencyRef = useRef("USD");

  // Local state ONLY for the controls UI (toggle + select) — isolated
  const [billingUI, setBillingUI] = useState(false);
  const [currencyUI, setCurrencyUI] = useState("USD");

  const sectionRef = useScrollReveal();

  const dispatchUpdate = () => {
    window.dispatchEvent(new CustomEvent("pricing:update"));
  };

  const handleBillingChange = (isAnnual) => {
    billingRef.current = isAnnual;
    setBillingUI(isAnnual);
    dispatchUpdate();
  };

  const handleCurrencyChange = (e) => {
    currencyRef.current = e.target.value;
    setCurrencyUI(e.target.value);
    dispatchUpdate();
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      aria-labelledby="pricing-heading"
      className="reveal"
      style={{ padding: "6rem 0" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Header */}
        <header style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p className="section-label">Pricing</p>
          <h2 id="pricing-heading" className="section-title" style={{ marginBottom: "1rem" }}>
            Transparent pricing.<br />No surprises.
          </h2>
          <p className="section-desc">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </header>

        {/* Controls — only these re-render on change */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "2.5rem",
        }}>
          {/* Billing Toggle */}
          <div className="pricing-toggle" role="group" aria-label="Billing cycle">
            <button
              className={`pricing-toggle-btn${!billingUI ? " active" : ""}`}
              onClick={() => handleBillingChange(false)}
              aria-pressed={!billingUI}
            >
              Monthly
            </button>
            <button
              className={`pricing-toggle-btn${billingUI ? " active" : ""}`}
              onClick={() => handleBillingChange(true)}
              aria-pressed={billingUI}
            >
              Annual
              <span style={{
                marginLeft: "0.4rem",
                fontSize: "0.65rem",
                background: billingUI ? "rgba(23,43,54,0.4)" : "rgba(255,200,1,0.15)",
                padding: "0.1rem 0.35rem",
                color: billingUI ? "#172B36" : "#FFC801",
              }}>-20%</span>
            </button>
          </div>

          {/* Currency Select */}
          <div style={{ position: "relative" }}>
            <label htmlFor="currency-select" style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.75rem",
              color: "#D9E8E2",
              marginRight: "0.5rem",
            }}>
              Currency:
            </label>
            <select
              id="currency-select"
              className="currency-select"
              value={currencyUI}
              onChange={handleCurrencyChange}
              aria-label="Select currency"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {PRICING_MATRIX.tariffs[c].symbol} {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          alignItems: "start",
        }}>
          {PRICING_MATRIX.tiers.map((tier) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              billingRef={billingRef}
              currencyRef={currencyRef}
            />
          ))}
        </div>

        {/* Footnote */}
        <p style={{
          textAlign: "center",
          marginTop: "2rem",
          fontSize: "0.8rem",
          color: "rgba(217,232,226,0.4)",
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          All prices shown exclude applicable taxes. Enterprise plans are custom-quoted.
        </p>
      </div>
    </section>
  );
}
