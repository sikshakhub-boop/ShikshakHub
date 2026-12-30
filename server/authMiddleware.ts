import type { Request, Response, NextFunction } from 'express';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import firebaseConfig from '../firebase-applet-config.json' with { type: 'json' };

export interface VerifiedAuthUser {
  uid: string;
  email: string;
  name: string;
  picture: string;
  provider: 'google.com' | 'facebook.com' | 'password';
}

declare global {
  namespace Express {
    interface Request {
      authUser?: VerifiedAuthUser;
    }
  }
}

const adminApp = getApps().length
  ? getApp()
  : initializeApp({ projectId: firebaseConfig.projectId });

const adminAuth = getAuth(adminApp);

function mapProvider(signInProvider: string | undefined): VerifiedAuthUser['provider'] {
  if (signInProvider === 'facebook.com') return 'facebook.com';
  if (signInProvider === 'password') return 'password';
  return 'google.com';
}

/**
 * Cryptographically verifies Firebase Auth ID tokens (Google/Facebook)
 * with zero IAM privileges required.
 */
export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  const token = header.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Missing authentication token' });
    return;
  }

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    if (!decoded.uid || decoded.firebase?.sign_in_provider === 'anonymous') {
      res.status(401).json({ error: 'Invalid account session' });
      return;
    }

    req.authUser = {
      uid: decoded.uid,
      email: typeof decoded.email === 'string' ? decoded.email : '',
      name: typeof decoded.name === 'string' ? decoded.name : '',
      picture: typeof decoded.picture === 'string' ? decoded.picture : '',
      provider: mapProvider(decoded.firebase?.sign_in_provider),
    };
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired session token' });
  }
}
