export function decide(order, tickets, linkedOrderIds, now) {
  if (order.source !== 2 || order.frameSource !== 7 || !order.accountId || !order.id
    || !order.contactId || typeof order.rush !== "boolean") return {action:"skip"};
  if (linkedOrderIds.includes(order.id)) return {action:"already_linked"};
  const duplicate = tickets.filter(t => t.accountId === order.accountId && t.title.trim().toLowerCase() === "collect frame"
    && !t.cleared && t.openedAt > now - 86400000 && t.openedAt <= now)
    .sort((a,b) => b.openedAt - a.openedAt)[0];
  if (duplicate) return {action:"link", ticketId:duplicate.id, upgrade:order.rush && !duplicate.rush};
  const barbadosDay = new Date(now - 4 * 3600000 + 86400000).toISOString().slice(0,10);
  return {action:"create",title:"collect frame",body:"collect frame",contactId:order.contactId,
    rush:order.rush,dueDate:order.rush ? null : barbadosDay};
}
