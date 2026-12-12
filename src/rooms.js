import { randomInt } from 'node:crypto';

export const RoomStatus = Object.freeze({
  WAITING: 'waiting',
  ACTIVE: 'active',
  FINISHED: 'finished'
});

export function newRoomCode() {
  return String(randomInt(100000, 1000000));
}

export function roomSummary(room) {
  return { id: room._id, status: room.status, players: room.players, result: room.result || null };
}
