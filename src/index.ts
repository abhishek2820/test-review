import express from 'express';

const app = express();

app.use(express.json());

app.post('/data', (req, res) => {
  const data = req.body;
  console.log('Received data:', data);
});

app.get('/', (req, res) => {
  res.send('Hello TypeScript!');
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
