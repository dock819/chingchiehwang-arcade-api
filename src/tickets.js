import { createHmac } from 'node:crypto';

export const TICKET_LIFETIME_MS = 30 * 1000;

function sign(data) {
  return createHmac('sha256', process.env.TICKET_SECRET).update(data).digest('base64url');
}

export function createTicket(user) {
  const payload = {
    sub: user.id,
    name: user.email,
    exp: Date.now() + TICKET_LIFETIME_MS
  };
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return data + '.' + sign(data);
}
