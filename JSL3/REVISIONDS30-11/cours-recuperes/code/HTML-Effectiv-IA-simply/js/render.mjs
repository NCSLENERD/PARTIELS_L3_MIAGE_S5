import { escapeHtml } from "./utils.mjs";

const cardTemplate = (ticket, activeFilter, ownerClasses) => {
  const dim = activeFilter && ticket.tag !== activeFilter ? " dim" : "";
  return `
    <article class="ticket${dim}" draggable="true" data-id="${escapeHtml(ticket.id)}">
      <div class="ticket-top">
        <span class="tid">${escapeHtml(ticket.id)}</span>
        <button
          type="button"
          class="tag tag-${escapeHtml(ticket.tag)}"
          data-tag="${escapeHtml(ticket.tag)}"
        >${escapeHtml(ticket.tag)}</button>
        <span class="est">${escapeHtml(ticket.est)}</span>
      </div>
      <div class="ttitle">${escapeHtml(ticket.title)}</div>
      <div class="ticket-bot">
        <span class="owner ${escapeHtml(ownerClasses[ticket.owner] || "o1")}">${escapeHtml(ticket.owner)}</span>
      </div>
    </article>
  `;
};

const columnTemplate = (
  column,
  columnTickets,
  activeFilter,
  estimates,
  ownerClasses,
) => {
  const points = columnTickets.reduce(
    (total, ticket) => total + (estimates[ticket.est] || 0),
    0,
  );
  const cards = columnTickets
    .map((ticket) => cardTemplate(ticket, activeFilter, ownerClasses))
    .join("");
  const pointLabel = points === 1 ? "pt" : "pts";

  return `
    <section class="col" data-col="${escapeHtml(column.key)}">
      <div class="col-head">
        <h2>${escapeHtml(column.label)}</h2>
        <span class="count">${columnTickets.length}</span>
      </div>
      <div class="col-body">${cards}</div>
      <div class="col-foot">estimate <b>${points} ${pointLabel}</b></div>
    </section>
  `;
};

export const renderBoard = (
  columns,
  tickets,
  activeFilter,
  estimates,
  ownerClasses,
) => {
  const ticketsByColumn = Object.groupBy(tickets, (ticket) => ticket.col);

  return {
    boardHtml: columns
      .map((column) =>
        columnTemplate(
          column,
          ticketsByColumn[column.key] || [],
          activeFilter,
          estimates,
          ownerClasses,
        ),
      )
      .join(""),
    summaryHtml: columns
      .map((column) => {
        const columnTickets = ticketsByColumn[column.key] || [];
        return `<b>${columnTickets.length}</b>&nbsp;${escapeHtml(column.key)}`;
      })
      .join('<span class="dot">·</span>'),
  };
};
