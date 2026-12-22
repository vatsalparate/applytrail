import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) throw new AppError('Sign in to continue', 401);

  const payload = jwt.verify(token, env.jwtSecret); // JsonWebTokenError handled centrally
  const user = await User.findById(payload.sub).select('_id name email');
  if (!user) throw new AppError('This account no longer exists', 401);

  req.user = user;
  next();
});
