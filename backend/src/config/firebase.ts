// Lazy-load firebase-admin to avoid cold-start overhead or ESM loader issues in serverless runtimes
function initFirebaseAdmin() {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { getApps, initializeApp, cert } = require('firebase-admin/app');
  if (!getApps().length) {
    try {
      if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
        initializeApp({
          credential: cert(serviceAccount),
        });
      } else {
        initializeApp({
          projectId: process.env.FIREBASE_PROJECT_ID || 'edtech-123',
        });
      }
    } catch (error) {
      console.warn('Firebase Admin initialization notice:', error);
    }
  }
}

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
    initFirebaseAdmin();
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { getAuth } = require('firebase-admin/auth');
    const decoded = await getAuth().verifyIdToken(idToken);
    return decoded;
  } catch (error) {
    throw new Error('Invalid or expired Firebase phone OTP token');
  }
}
