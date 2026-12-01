import { Router, Request, Response } from 'express';
import { User } from '../models/User';
import { verifyFirebasePhoneToken } from '../config/firebase';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

/**
 * POST /api/auth/verify-otp
 * Pure Mobile Phone OTP Authentication (No email/password allowed).
 * Accepts either:
 * - { idToken: string } from Firebase Phone Auth client SDK
 * - { phone: string, otp: string } for simulated dev OTP verification (e.g. 123456)
 */
router.post('/verify-otp', async (req: Request, res: Response) => {
  const { idToken, phone, otp, name } = req.body;

  let verifiedPhone = '';
  let firebaseUid = '';

  if (idToken) {
    try {
      const decoded = await verifyFirebasePhoneToken(idToken);
      verifiedPhone = decoded.phone_number || '';
      firebaseUid = decoded.uid;
    } catch (err: any) {
      return res.status(400).json({ error: 'Invalid Firebase phone OTP token.' });
    }
  } else if (phone && otp) {
    // Development / Demo OTP verification
    const cleaned = phone.replace(/\D/g, '').slice(-10);
    if (cleaned.length !== 10) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
    }
    // Accept valid 6-digit OTP (e.g. 123456 or matching demo test)
    if (otp.length !== 6) {
      return res.status(400).json({ error: 'Please enter a valid 6-digit OTP code.' });
    }
    verifiedPhone = `+91${cleaned}`;
    firebaseUid = `dev-firebase-${cleaned}`;
  } else {
    return res.status(400).json({
      error: 'Authentication failed. Please provide phone number and OTP code.',
    });
  }

  // Find or create devotee record in MongoDB
  let user = await User.findOne({ phone: verifiedPhone });
  if (!user) {
    user = await User.create({
      phone: verifiedPhone,
      firebaseUid,
      name: name?.trim() || 'Devotee',
      role: 'customer',
      isActive: true,
      addresses: [],
    });
  }

  // Simulated session token (or JWT)
  const sessionToken = `demo-devotee-token-${verifiedPhone}`;

  return res.json({
    message: 'Mobile OTP verified successfully. Welcome to Pooja Bhandar.',
    token: sessionToken,
    user: {
      id: user._id,
      phone: user.phone,
      name: user.name,
      role: user.role,
      addresses: user.addresses,
    },
  });
});

/**
 * PATCH /api/auth/profile
 * Update profile details (name, email, gotra) after mobile login
 */
router.patch('/profile', async (req: Request, res: Response) => {
  try {
    const { phone, name, email, gotra } = req.body;
    if (!phone) {
      return res.status(400).json({ error: 'Phone number is required.' });
    }
    const cleaned = phone.replace(/\D/g, '').slice(-10);
    if (cleaned.length !== 10) {
      return res.status(400).json({ error: 'Valid 10-digit phone number is required.' });
    }
    const formattedPhone = `+91${cleaned}`;

    const updateFields: any = {};
    if (name?.trim()) updateFields.name = name.trim();
    if (email?.trim()) updateFields.email = email.trim();
    if (gotra?.trim()) updateFields.gotra = gotra.trim();

    const user = await User.findOneAndUpdate(
      { phone: formattedPhone },
      {
        $set: updateFields,
        $setOnInsert: {
          phone: formattedPhone,
          firebaseUid: `dev-firebase-${cleaned}`,
          role: 'customer',
          isActive: true,
        },
      },
      { new: true, upsert: true }
    );

    return res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        phone: user.phone,
        name: user.name,
        email: user.email,
        gotra: (user as any).gotra,
        role: user.role,
      },
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to update profile.' });
  }
});

/**
 * GET /api/auth/me
 * Retrieves authenticated devotee profile
 */
router.get('/me', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  return res.json({
    user: req.user,
  });
});

/**
 * POST /api/auth/addresses
 * Add a saved address
 */
router.post('/addresses', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const user = req.user!;
  const { label, fullName, phone, line1, line2, city, state, pincode, landmark, isDefault } = req.body;

  if (!line1 || !pincode || !city) {
    return res.status(400).json({ error: 'Incomplete address details.' });
  }

  if (isDefault) {
    user.addresses.forEach((a) => (a.isDefault = false));
  }

  user.addresses.push({
    label: label || 'Home',
    fullName: fullName || user.name,
    phone: phone || user.phone,
    line1,
    line2,
    city,
    state: state || 'Uttar Pradesh',
    pincode,
    landmark,
    isDefault: isDefault ?? (user.addresses.length === 0),
  });

  await user.save();
  return res.json({ message: 'Address saved successfully', addresses: user.addresses });
});

export default router;
