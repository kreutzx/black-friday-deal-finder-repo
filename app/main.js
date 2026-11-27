// The deal finder app: hash routes, search and filters, sorting, and the
// shareable filter state in the query string (?cat=&store=&minoff=&sort=&q=)
// so a filtered view is a real address, not a staged pose.
//
//   #/            the board, with search + filters
//   #/deal/<id>  one deal, with its verdict and evidence
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { loadRegistry, registryCounts } from "./registry.js";
import { percentOff, savings, usdWhole } from "./format.js";
import { boardPage, dealPage, dealRows, missingPage } from "./views.js";

const { deals, rejected } = loadRegistry();
const counts = registryCounts(deals);
const app = document.getElementById("app");

function readQueryState() {
  const params = new URLSearchParams(location.search);
  const minOff = Number(params.get("minoff") ?? 0);
  return {
    q: params.get("q") ?? "",
    category: params.get("cat") ?? "",
    store: params.get("store") ?? "",
    minOff: [0, 25, 40, 50].includes(minOff) ? minOff : 0,
    sort: ["discount", "saving", "price", "name"].includes(params.get("sort") ?? "")
      ? params.get("sort")
      : "discount",
  };
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let shown = deals.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (percentOff(deal) < state.minOff) return false;
    if (q !== "" && !`${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "discount") shown.sort((a, b) => percentOff(b) - percentOff(a) || savings(b) - savings(a));
  else if (state.sort === "saving") shown.sort((a, b) => savings(b) - savings(a));
  else if (state.sort === "price") shown.sort((a, b) => a.price - b.price);
  else shown.sort((a, b) => a.title.localeCompare(b.title));
  return shown;
}

function writeStats() {
  document.getElementById("stat-deals").textContent = String(counts.dealCount);
  document.getElementById("stat-stores").textContent = String(counts.storeCount);
  document.getElementById("stat-categories").textContent = String(counts.categoryCount);
  document.getElementById("stat-checked").textContent = String(counts.checkedCount);
  document.getElementById("stat-savings").textContent = usdWhole(counts.totalSavings);
  document.getElementById("stat-true").textContent = String(counts.trueDealCount);
}

function bindFilters(state) {
  const rerender = () => {
    state.q = document.getElementById("q").value;
    state.category = document.getElementById("category").value;
    state.store = document.getElementById("store").value;
    state.minOff = Number(document.getElementById("minoff").value);
    state.sort = document.getElementById("sort").value;
    const shown = applyFilters(state);
    const line = document.getElementById("result-line");
    line.innerHTML = `Showing <strong>${shown.length}</strong> of <strong>${deals.length}</strong> deals · total savings across the board: <strong>${usdWhole(counts.totalSavings)}</strong>`;
    const grid = app.querySelector(".grid, .empty");
    if (grid) grid.outerHTML = dealRows(shown);
  };
  for (const id of ["q", "category", "store", "minoff", "sort"]) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", rerender);
  }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Deal not found"} | Real Deal Finder`;
    if (!found) {
      app.innerHTML = missingPage();
    } else {
      const same = found.group
        ? deals.filter((d) => d.group === found.group && d.id !== found.id)
        : [];
      app.innerHTML = dealPage(found, same);
    }
  } else {
    document.title = "Real Deal Finder — Black Friday 2026";
    const state = readQueryState();
    const shown = applyFilters(state);
    app.innerHTML = boardPage(state, counts, shown, deals.length);
    bindFilters(state);
  }
  writeStats();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
