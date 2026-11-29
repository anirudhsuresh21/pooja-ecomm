import { Request, Response, NextFunction } from 'express';
import { verifyFirebasePhoneToken } from '../config/firebase';
import { User, IUser } from '../models/User';

export interface AuthenticatedRequest extends Request {
  user?: IUser;
  phone?: string;
  firebaseUid?: string;
}

export async function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Bearer token missing.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = await verifyFirebasePhoneToken(token);
    const phone = decoded.phone_number || '';
    const firebaseUid = decoded.uid;

    let user = await User.findOne({ phone });
    if (!user) {
      user = await User.create({
        phone,
        firebaseUid,
        name: 'Devotee',
        role: 'customer',
        isActive: true,
      });
    }

    req.user = user;
    req.phone = phone;
    req.firebaseUid = firebaseUid;
    next();
  } catch (error: any) {
    return res.status(401).json({ error: 'Invalid or expired phone OTP authentication token.' });
  }
}
