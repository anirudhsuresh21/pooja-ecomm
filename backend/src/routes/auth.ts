import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { createError } from '../middleware/errorHandler';
import { Request, Response, NextFunction } from 'express';

const router = Router();

function signToken(userId: string): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET not configured');
  const expiresIn = (process.env.JWT_EXPIRES_IN || '7d') as jwt.SignOptions['expiresIn'];
  return jwt.sign({ id: userId }, secret, {
    expiresIn,
  });
}

// POST /api/auth/register
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters'),
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(createError(errors.array()[0].msg, 400));
    }

    const { name, email, password } = req.body as {
      name: string;
      email: string;
      password: string;
    };

    const existing = await User.findOne({ email });
    if (existing) return next(createError('Email already registered', 409));

    const user = await User.create({
      name,
      email,
      passwordHash: password, // pre-save hook hashes it
    });

    const token = signToken((user._id as mongoose.Types.ObjectId).toString());
    res.status(201).json({ success: true, data: { token, user } });
  }
);

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(createError('Invalid credentials', 400));
    }

    const { email, password } = req.body as { email: string; password: string };
    const user = await User.findOne({ email, isActive: true });
    if (!user) return next(createError('Invalid credentials', 401));

    const valid = await user.comparePassword(password);
    if (!valid) return next(createError('Invalid credentials', 401));

    const token = signToken((user._id as mongoose.Types.ObjectId).toString());
    res.json({ success: true, data: { token, user } });
  }
);

export default router;

// Need to import mongoose for ObjectId type usage above
import mongoose from 'mongoose';
