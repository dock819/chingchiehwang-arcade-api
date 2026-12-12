# chingchiehwang-arcade-api

Hono + MongoDB API for the arcade: accounts, Battleship, and rooms for The Mind.

## Run locally

Create `.env` with `MONGODB_URI`, `DB_NAME`, `TICKET_SECRET` and `SERVICE_SECRET` (shared with the realtime service), then:

```sh
npm install
npm run dev   # http://localhost:3000
```

## Endpoints

| Endpoint | Description |
|---|---|
| `POST /api/auth/signup`, `/login`, `/logout`, `GET /api/auth/me` | Password accounts |
| `POST /api/tickets` | 30-second socket ticket for the realtime service |
| `POST /api/rooms`, `GET /api/rooms/:id` | Rooms for The Mind |
| `/internal/rooms/:id`, `/start`, `/finish` | Realtime service only (`Secret` header) |
| `/api/games...` | Battleship |

