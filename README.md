# chingchiehwang-arcade-api

Hono + MongoDB API for the arcade: accounts (password and GitHub), Battleship, and rooms for The Mind.

## Run locally

Create `.env` with `MONGODB_URI`, `DB_NAME`, `TICKET_SECRET`, `SERVICE_SECRET` (shared with the realtime service), `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`, then:

```sh
npm install
npm run dev   # http://localhost:3000
```

## Endpoints

| Endpoint | Description |
|---|---|
| `POST /api/auth/signup`, `/login`, `/logout`, `GET /api/auth/me` | Password accounts |
| `POST /api/auth/github` | Log in with a GitHub code |
| `POST /api/tickets` | 30-second socket ticket for the realtime service |
| `POST /api/rooms`, `GET /api/rooms/:id` | Rooms for The Mind |
| `/internal/rooms/:id`, `/start`, `/finish` | Realtime service only (`Secret` header) |
| `/api/games...` | Battleship |

## GitHub login

The API exchanges GitHub's one-time code for a token server-side and reads the user's verified email. If a password account has the same email, GitHub is linked to it and both logins work.
