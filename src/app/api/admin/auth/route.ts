import { NextRequest, NextResponse } from 'next/server';

// Simple in-memory store for 2FA codes (in production, use Redis or database)
const twoFactorCodes = new Map<string, { code: string; expires: number }>();

function generate2FACode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function cleanupExpiredCodes() {
  const now = Date.now();
  for (const [sessionId, data] of twoFactorCodes.entries()) {
    if (data.expires < now) {
      twoFactorCodes.delete(sessionId);
    }
  }
}

export async function GET(request: NextRequest) {
  const session = request.cookies.get('admin_session');
  const twoFactorVerified = request.cookies.get('admin_2fa_verified');

  if (session && session.value === 'authenticated' && twoFactorVerified && twoFactorVerified.value === 'true') {
    return NextResponse.json({ authenticated: true, twoFactorVerified: true });
  } else if (session && session.value === 'authenticated') {
    return NextResponse.json({ authenticated: true, twoFactorVerified: false });
  }

  return NextResponse.json({ authenticated: false, twoFactorVerified: false }, { status: 401 });
}

export async function POST(request: NextRequest) {
  const { password, twoFactorCode, sessionId } = await request.json();

  // Clean up expired codes
  cleanupExpiredCodes();

  // If verifying 2FA code
  if (twoFactorCode && sessionId) {
    const storedCode = twoFactorCodes.get(sessionId);
    if (storedCode && storedCode.code === twoFactorCode && storedCode.expires > Date.now()) {
      // Remove used code
      twoFactorCodes.delete(sessionId);

      const response = NextResponse.json({ success: true, twoFactorVerified: true });

      // Set 2FA verification cookie
      response.cookies.set('admin_2fa_verified', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24, // 24 hours
      });

      return response;
    }
    return NextResponse.json({ error: 'Invalid or expired 2FA code' }, { status: 401 });
  }

  // Password authentication
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

  if (password === ADMIN_PASSWORD) {
    // Generate 2FA code
    const code = generate2FACode();
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Store code (expires in 5 minutes)
    twoFactorCodes.set(sessionId, {
      code,
      expires: Date.now() + (5 * 60 * 1000)
    });

    // Set temporary session cookie
    const response = NextResponse.json({
      success: true,
      requiresTwoFactor: true,
      sessionId,
      message: '2FA code sent to admin email/phone'
    });

    response.cookies.set('admin_session', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 30, // 30 minutes (temporary until 2FA verified)
    });

    // In production, send code via email/SMS
    console.log(`2FA Code for session ${sessionId}: ${code}`);

    return response;
  }

  return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
}

export async function DELETE(request: NextRequest) {
  const response = NextResponse.json({ success: true });

  // Clear all admin cookies
  response.cookies.set('admin_session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
  });

  response.cookies.set('admin_2fa_verified', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
  });

  return response;
}