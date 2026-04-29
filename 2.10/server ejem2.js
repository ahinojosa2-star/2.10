app.use(express.json());

app.post('/multiplicar', (req, res) => {
  const { a, b } = req.body;
  res.json({ resultado: a * b });
});