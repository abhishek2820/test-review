import express from 'express';

const router = express.Router();

router.post('/users', (req, res) => {
  const user = req.body;

  if (user.name.length > 0) {
    res.json({ success: true });
    res.send('User created');
  }
});

export default router;
