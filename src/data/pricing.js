/**
 * Multi-dimensional pricing matrix.
 * Formula: finalPrice = baseRate * tariff * (isAnnual ? 0.8 : 1)
 * No hardcoded UI values — all computed dynamically.
 */

export const PRICING_MATRIX = {
  tiers: [
    {
      id: "starter",
      name: "Starter",
      baseRate: 29,            // USD base
      description: "For indie hackers and small teams just getting started.",
      features: [
        "Up to 5 automation pipelines",
        "10k API calls / month",
        "Basic analytics dashboard",
        "Community support",
        "1 workspace",
      ],
      featured: false,
      cta: "Get Started Free",
    },
    {
      id: "pro",
      name: "Pro",
      baseRate: 79,
      description: "For growing teams that need power and flexibility.",
      features: [
        "Unlimited pipelines",
        "500k API calls / month",
        "Advanced analytics & exports",
        "Priority email support",
        "5 workspaces",
        "Custom integrations",
        "AI co-pilot access",
      ],
      featured: true,
      cta: "Start Pro Trial",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      baseRate: 249,
      description: "For organizations that demand compliance and scale.",
      features: [
        "Unlimited everything",
        "Unlimited API calls",
        "White-label options",
        "Dedicated success manager",
        "SLA guarantee (99.99%)",
        "On-premise deployment",
        "SSO & SAML support",
        "Custom AI model fine-tuning",
      ],
      featured: false,
      cta: "Contact Sales",
    },
  ],

  // Regional tariff multipliers
  tariffs: {
    USD: { symbol: "$", code: "USD", multiplier: 1.0 },
    INR: { symbol: "₹", code: "INR", multiplier: 83.5 },
    EUR: { symbol: "€", code: "EUR", multiplier: 0.92 },
  },

  annualDiscountMultiplier: 0.8,  // 20% off
};

/**
 * Compute price for a single tier given currency + billing cycle.
 * Returns { symbol, amount } — never a hardcoded string.
 */
export function computePrice(tier, currencyCode, isAnnual) {
  const tariff = PRICING_MATRIX.tariffs[currencyCode];
  const discount = isAnnual ? PRICING_MATRIX.annualDiscountMultiplier : 1;
  const raw = tier.baseRate * tariff.multiplier * discount;

  // INR: round to nearest 10; others: round to integer
  const amount = currencyCode === "INR"
    ? Math.round(raw / 10) * 10
    : Math.round(raw);

  return { symbol: tariff.symbol, amount };
}
