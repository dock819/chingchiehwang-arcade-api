import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { getUser } from './middleware.js';
import auth from './routes/auth.js';
import games from './routes/games.js';
import rooms from './routes/rooms.js';
import tickets from './routes/tickets.js';
import internal from './routes/internal.js';

const app = new Hono();

app.get('/health', (c) => c.json({ ok: true }, 200));

app.route('/internal', internal);

app.use('/api/*', getUser);
app.route('/api/auth', auth);
app.route('/api/games', games);
app.route('/api/rooms', rooms);
app.route('/api/tickets', tickets);

app.onError((err, c) => {
  console.error(err);
  return c.json({ error: err.message }, err.status || 500);
});

const port = Number(process.env.PORT) || 3000;
serve({ fetch: app.fetch, port: port });
console.log('API listening on port ' + port);
