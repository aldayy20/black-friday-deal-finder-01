// Boot and routing for Deal Radar. Two hash routes, no framework:
//
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with its price math and store comparison
//
// window.__shotReady is false while a view renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./deals.js";
import { emptyState, resetState } from "./filters.js";
import { detailHtml, listHtml, missingHtml } from "./views.js";

const app = document.getElementById("app");
const state = emptyState();

// A list view may carry its filters in the hash query, so a filtered view is
// shareable and a screenshot can show a filter working: #/?category=Audio,
// #/?q=airpods, #/?store=Amazon&minoff=50, #/?signal=low&sort=signal.
function readListQuery() {
  const query = location.hash.split("?")[1] ?? "";
  const params = new URLSearchParams(query);
  state.query = params.get("q") ?? "";
  state.category = params.get("category") ?? "All";
  state.store = params.get("store") ?? "All";
  state.minOff = Number(params.get("minoff") ?? 0) || 0;
  state.signal = params.get("signal") ?? "All";
  state.sort = params.get("sort") ?? "discount";
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Radar`;
    app.innerHTML = found ? detailHtml(found) : missingHtml();
  } else {
    readListQuery();
    document.title = "Deal Radar — Black Friday 2026";
    app.innerHTML = listHtml(state);
    wireControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  const q = app.querySelector("#q");
  const cat = app.querySelector("#cat");
  const store = app.querySelector("#store");
  const minoff = app.querySelector("#minoff");
  const sig = app.querySelector("#sig");
  const sort = app.querySelector("#sort");
  const clear = app.querySelector("#clear-filters");
  const rerender = () => render();
  if (clear) {
    clear.addEventListener("click", () => {
      resetState(state);
      render();
    });
  }
  q.addEventListener("input", () => {
    state.query = q.value;
    render();
    const again = app.querySelector("#q");
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  cat.addEventListener("change", () => { state.category = cat.value; rerender(); });
  store.addEventListener("change", () => { state.store = store.value; rerender(); });
  minoff.addEventListener("change", () => { state.minOff = Number(minoff.value); rerender(); });
  sig.addEventListener("change", () => { state.signal = sig.value; rerender(); });
  sort.addEventListener("change", () => { state.sort = sort.value; rerender(); });
}

window.addEventListener("hashchange", render);
render();
