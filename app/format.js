// Money and date formatting for the deal finder. Everything shown on the
// site goes through here so prices and check times render the same way
// on every card, row and detail page.

export function usd(amount) {
  const rounded = Math.round(Number(amount) * 100) / 100;
  return `$${rounded.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function usdWhole(amount) {
  return `$${Math.round(Number(amount)).toLocaleString("en-US")}`;
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savings(deal) {
  return deal.was - deal.price;
}

export function checkedLabel(iso) {
  const date = new Date(iso);
  return (
    date.toLocaleString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "UTC",
    }) + " UTC"
  );
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
}
