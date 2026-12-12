import { Hono } from 'hono';
import { z } from 'zod';
import { rooms } from '../db.js';
import { requireUser, validate } from '../middleware.js';
import { newRoomCode, roomSummary, RoomStatus } from '../rooms.js';

const router = new Hono();

export const roomIdSchema = z.object({
  id: z.string().regex(/^\d{6}$/, 'Invalid room code')
});

router.post('/', requireUser, async (c) => {
  const room = { _id: newRoomCode(), status: RoomStatus.WAITING, players: [], createdAt: new Date() };
  await rooms.insertOne(room);
  return c.json({ room: roomSummary(room) }, 201);
});

router.get('/:id', validate('param', roomIdSchema), async (c) => {
  const doc = await rooms.findOne({ _id: c.req.valid('param').id });
  if (!doc) {
    return c.json({ error: 'Room not found' }, 404);
  }
  return c.json({ room: roomSummary(doc) }, 200);
});

export default router;
