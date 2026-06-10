const express = require('express');

const router = express.Router();
const authenticate = require('../middleware/auth.middleware');
const {
  register,
  login
} = require('../controllers/auth.controller');

router.post('/register', register);

router.post('/login', login);
router.get(
  '/profile',
  authenticate,
  async (req, res) => {
    return res.json({
      user: req.user
    });
  }
);
module.exports = router;