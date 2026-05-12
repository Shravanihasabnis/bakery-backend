import express from 'express';
import rateLimit from 'express-rate-limit';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 5, 
  message: { success: false, error: 'Too many attempts, try again in 15 minutes' }
});

router.post('/register', register);
router.post('/login', loginLimiter, login);

export default router;