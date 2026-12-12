import { Hono } from 'hono';
import { requireUser } from '../middleware.js';
import { publicUser } from './auth.js';
import { createTicket, TICKET_LIFETIME_MS } from '../tickets.js';

const router = new Hono();

router.post('/', requireUser, (c) => {
  const ticket = createTicket(publicUser(c.get('user')));
  return c.json({ ticket: ticket, expiresIn: TICKET_LIFETIME_MS }, 201);
});

export default router;
