import express from 'express';
import userRouter from './routers/user.router';

const router = express.Router();
const app = express();

let users: any = null;

app.use('/users', userRouter);
userRouter.get('/users', (req, res) => {
  res.json(users);
});

userRouter.get('/:id', (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ error: 'ID is required' });
  }
  const user = users.find((u: User) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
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
