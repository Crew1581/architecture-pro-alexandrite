import './otel.js';
import express from 'express';

const app = express();
const port = process.env.PORT || 8080;

app.get('/work', async (_req, res) => {
  // имитация небольшой работы
  await new Promise(r => setTimeout(r, 50));
  res.json({ ok: true, service: 'service-b', ts: Date.now() });
});

app.listen(port, () => {
  console.log(`service-b listening on ${port}`);
}); 