import { buildMarkdown } from "./utils.mjs";
import { renderBoard } from "./render.mjs";
import { fetchBoardData } from "./api.mjs";

// ---------- data ----------
let data;
try {
  data = await fetchBoardData();
} catch (error) {
  document.getElementById("board").textContent = "Unable to load board data.";
  throw error;
}

const COLUMNS = data.COLUMNS;
const EST_PTS = data.EST_PTS;
const INITIAL = data.INITIAL;
const OWNER_CLASS = data.OWNER_CLASS;

let tickets = []; // live state
let activeFilter = null; // tag string or null
let dragId = null;

// ---------- templates ----------
const board = document.getElementById("board");

// ---------- interactions ----------
board.addEventListener("dragstart", (event) => {
  const card = event.target.closest(".ticket");
  if (!card) return;

  dragId = card.dataset.id;
});

board.addEventListener("dragover", (event) => {
  if (event.target.closest(".col")) {
    event.preventDefault();
  }
});

board.addEventListener("drop", (event) => {
  const column = event.target.closest(".col");
  if (!column || !board.contains(column)) return;

  event.preventDefault();

  const ticket = tickets.find((item) => item.id === dragId);

  if (ticket && ticket.col !== column.dataset.col) {
    ticket.col = column.dataset.col;
    render();
  }

  dragId = null;
});

const render = () => {
  const html = renderBoard(
    COLUMNS,
    tickets,
    activeFilter,
    EST_PTS,
    OWNER_CLASS,
  );
  board.innerHTML = html.boardHtml;
  document.getElementById("summary").innerHTML = html.summaryHtml;

  const badge = document.getElementById("filterBadge");

  badge.classList.toggle("on", Boolean(activeFilter));
  badge.textContent = activeFilter ? `filter: ${activeFilter} ×` : "";
};

document.getElementById("filterBadge").addEventListener("click", () => {
  activeFilter = null;
  render();
});

// ---------- export ----------

const copyBtn = document.getElementById("copyBtn");
let copyTimer = null;

function flashCopied() {
  copyBtn.textContent = "Copied ✓";
  copyBtn.classList.add("copied");

  clearTimeout(copyTimer);

  copyTimer = setTimeout(function () {
    copyBtn.textContent = "Copy as markdown";
    copyBtn.classList.remove("copied");
  }, 1200);
}

copyBtn.addEventListener("click", async function () {
  const md = buildMarkdown(COLUMNS, tickets, EST_PTS);

  try {
    await navigator.clipboard.writeText(md);
    flashCopied();
  } catch (error) {
    copyBtn.textContent = "Copy failed";
  }
});

function resetTickets() {
  tickets = INITIAL.map((ticket) => ({ ...ticket }));
  activeFilter = null;
  render();
}

document.getElementById("resetBtn").addEventListener("click", resetTickets);

// ---------- init ----------
resetTickets();
