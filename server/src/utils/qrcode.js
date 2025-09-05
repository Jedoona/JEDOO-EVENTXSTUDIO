export const buildQrPayload = (ticket) => {
  const payload = {
    t: ticket._id?.toString(),
    e: ticket.eventId?.toString(),
    u: ticket.userEmail,
    s: ticket.seatNumber,
    ts: new Date(ticket.createdAt || Date.now()).toISOString()
  };
  return JSON.stringify(payload);
};