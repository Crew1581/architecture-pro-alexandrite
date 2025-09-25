import './otel.js';
import express from 'express';
import axios from 'axios';

const app = express();
const port = process.env.PORT || 8080;

app.get('/', async (_req, res) => {
  try {
    const response = await axios.get('http://service-b:8080/work', { timeout: 2000 });
    res.json({ ok: true, from: 'service-a', b: response.data, ts: Date.now() });
  } catch (e) {
    res.status(502).json({ ok: false, error: e.message });
  }
});

app.listen(port, () => {
  console.log(`service-a listening on ${port}`);
}); 