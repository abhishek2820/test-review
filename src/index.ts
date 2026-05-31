import express from 'express';

const app = express();

let users: any = null;

app.post('/users', (req, res) => {
  const user = req.body;

  if (user.name.length > 0) {
    users.push(user);
  }

  res.json({ success: true });
  res.send('User created');
});

app.get('/users/:id', (req, res) => {
  const id = req.params.id;

  const user = users.find((u: any) => (u.id = id));

  res.json(user);
});

app.get('/divide', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  res.json({
    result: a / b,
  });
});

app.get('/admin', (req, res) => {
  res.json(process.env);
});

app.listen('3000', () => {
  console.log('Server started');
});
