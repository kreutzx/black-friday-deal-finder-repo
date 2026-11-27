// The deal registry: every deal is validated at startup before anything
// renders, and the counts the site displays are computed here from the
// data, never typed in. A deal that fails validation is dropped and named
// in the console, so a bad record can never reach the page.

import { deals } from "./deals.js";
import { percentOff, savings } from "./format.js";

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateDeal(deal) {
  const problems = [];
  if (typeof deal.id !== "string" || deal.id.length === 0) problems.push("missing id");
  if (typeof deal.title !== "string" || deal.title.length < 3) problems.push("missing title");
  if (typeof deal.store !== "string" || deal.store.length === 0) problems.push("missing store");
  if (typeof deal.category !== "string" || deal.category.length === 0) problems.push("missing category");
  if (typeof deal.price !== "number" || !Number.isFinite(deal.price) || deal.price <= 0) problems.push("bad sale price");
  if (typeof deal.was !== "number" || !Number.isFinite(deal.was) || deal.was <= deal.price) problems.push("usual price must exceed sale price");
  if (!isHttpUrl(deal.url)) problems.push("bad store link");
  if (typeof deal.checked !== "string" || Number.isNaN(Date.parse(deal.checked))) problems.push("missing check time");
  if (typeof deal.source !== "string" || deal.source.length < 3) problems.push("missing source");
  if (typeof deal.note !== "string" || deal.note.length < 3) problems.push("missing evidence note");
  return problems;
}

export function loadRegistry() {
  const valid = [];
  const rejected = [];
  for (const deal of deals) {
    const problems = validateDeal(deal);
    if (problems.length === 0) valid.push(deal);
    else rejected.push({ id: deal.id ?? "(no id)", problems });
  }
  if (rejected.length > 0) {
    console.warn("Dropped invalid deals:", rejected);
  }
  return { deals: valid, rejected };
}

export function registryCounts(validDeals) {
  const stores = new Set(validDeals.map((d) => d.store));
  const categories = new Set(validDeals.map((d) => d.category));
  const totalSavings = validDeals.reduce((sum, d) => sum + savings(d), 0);
  const trueDeals = validDeals.filter((d) => percentOff(d) >= 50).length;
  const byCategory = {};
  const byStore = {};
  for (const deal of validDeals) {
    byCategory[deal.category] = (byCategory[deal.category] ?? 0) + 1;
    byStore[deal.store] = (byStore[deal.store] ?? 0) + 1;
  }
  return {
    dealCount: validDeals.length,
    storeCount: stores.size,
    categoryCount: categories.size,
    checkedCount: validDeals.length,
    totalSavings,
    trueDealCount: trueDeals,
    byCategory,
    byStore,
    categories: [...categories].sort(),
    stores: [...stores].sort(),
  };
}
