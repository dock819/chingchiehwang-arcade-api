import { Hono } from 'hono';
import { z } from 'zod';
import { MIN_PLAYERS, MAX_PLAYERS } from '@chingchiehwang/arcade-core';
import { rooms } from '../db.js';
import { requireService, validate } from '../middleware.js';
import { roomSummary, RoomStatus } from '../rooms.js';
import { roomIdSchema } from './rooms.js';

const router = new Hono();
router.use('*', requireService);

const playerSchema = z.object({ id: z.string().min(1), name: z.string().min(1) });

const startSchema = z.object({
  players: z.array(playerSchema).min(MIN_PLAYERS).max(MAX_PLAYERS)
});

const finishSchema = z.object({
  outcome: z.enum(['won', 'lost', 'abandoned']),
  level: z.number().int().min(1),
  livesLeft: z.number().int().min(0)
});

router.get('/rooms/:id', validate('param', roomIdSchema), async (c) => {
  const doc = await rooms.findOne({ _id: c.req.valid('param').id });
  if (!doc) return c.json({ error: 'Room not found' }, 404);
  return c.json({ room: roomSummary(doc) }, 200);
});

router.post('/rooms/:id/start', validate('param', roomIdSchema), validate('json', startSchema), async (c) => {
  const id = c.req.valid('param').id;
  const { players } = c.req.valid('json');

  const doc = await rooms.findOneAndUpdate(
    { _id: id, status: RoomStatus.WAITING },
    { $set: { status: RoomStatus.ACTIVE, players: players } },
    { returnDocument: 'after' }
  );
  if (doc) return c.json({ room: roomSummary(doc) }, 200);

  const existing = await rooms.findOne({ _id: id });
  if (!existing) return c.json({ error: 'Room not found' }, 404);
  return c.json({ error: 'This game has already started' }, 409);
});

router.post('/rooms/:id/finish', validate('param', roomIdSchema), validate('json', finishSchema), async (c) => {
  const id = c.req.valid('param').id;
  await rooms.updateOne(
    { _id: id, status: { $ne: RoomStatus.FINISHED } },
    { $set: { status: RoomStatus.FINISHED, result: c.req.valid('json') } }
  );
  const doc = await rooms.findOne({ _id: id });
  if (!doc) return c.json({ error: 'Room not found' }, 404);
  return c.json({ room: roomSummary(doc) }, 200);
});

export default router;
