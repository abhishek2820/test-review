import express from 'express';
import userRouter from './routers/user.router';

const router = express.Router();
const app = express();

let users: any = null;

app.use('/users', userRouter);
userRouter.get('/users', (req, res) => {
  res.json(users);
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
