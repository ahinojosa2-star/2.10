const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());

app.get('/suma', (req, res) => {
  let a = parseInt(req.query.a);
  let b = parseInt(req.query.b);
  res.json({ resultado: a + b });
});

app.get('/resta', (req, res) => {
  let a = parseInt(req.query.a);
  let b = parseInt(req.query.b);
  res.json({ resultado: a - b });
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});