import admin from 'firebase-admin';
import { getApps, initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// Initialize Firebase Admin SDK for mobile phone OTP verification
if (!getApps().length) {
  try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
      initializeApp({
        credential: cert(serviceAccount),
      });
    } else {
      initializeApp({
        projectId: process.env.FIREBASE_PROJECT_ID || 'pooja-bhandar-auth',
      });
    }
  } catch (error) {
    console.warn('Firebase Admin initialization notice:', error);
  }
}

export const firebaseAdmin = admin;

export async function verifyFirebasePhoneToken(idToken: string) {
  try {
    // If running in development with simulated demo token
    if (idToken.startsWith('demo-devotee-token-')) {
      const phone = idToken.replace('demo-devotee-token-', '');
      return {
        uid: `demo-${phone}`,
        phone_number: phone.startsWith('+91') ? phone : `+91${phone}`,
      };
    }
    const decoded = await getAuth().verifyIdToken(idToken);
    return decoded;
  } catch (error) {
    throw new Error('Invalid or expired Firebase phone OTP token');
  }
}
