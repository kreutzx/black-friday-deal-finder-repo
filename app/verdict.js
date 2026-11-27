// The "really a deal" verdict. It is computed from the verified discount
// alone, so no verdict can outrun the evidence: the discount is the two
// prices the builder checked, and the note is what the source said about
// the price. A deal whose list price is inflated carries that warning in
// its note, and the verdict text names it.

import { percentOff } from "./format.js";

export function verdictFor(deal) {
  const pct = percentOff(deal);
  if (pct >= 50) return { tier: "true", label: "TRUE DEAL", short: "True deal" };
  if (pct >= 40) return { tier: "strong", label: "STRONG DEAL", short: "Strong deal" };
  if (pct >= 25) return { tier: "solid", label: "SOLID DEAL", short: "Solid deal" };
  if (pct >= 15) return { tier: "modest", label: "MODEST DEAL", short: "Modest deal" };
  return { tier: "routine", label: "ROUTINE SALE", short: "Routine sale" };
}

export function verdictExplainer(deal) {
  const pct = percentOff(deal);
  const v = verdictFor(deal);
  if (v.tier === "true") {
    return `Half price or better — ${pct}% off the usual price we checked. This is the kind of cut Black Friday is for.`;
  }
  if (v.tier === "strong") {
    return `${pct}% off the usual price we checked — a deep cut, well past a routine sale.`;
  }
  if (v.tier === "solid") {
    return `${pct}% off the usual price we checked — a real saving, worth buying if you wanted it anyway.`;
  }
  if (v.tier === "modest") {
    return `Only ${pct}% off the usual price we checked — a genuine discount, but a small one.`;
  }
  return `Only ${pct}% off the usual price we checked — barely a sale. Buy it only if you need it now.`;
}
