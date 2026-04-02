import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Protect admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const session = request.cookies.get('admin_session');
    const twoFactorVerified = request.cookies.get('admin_2fa_verified');

    // Allow access to login and 2FA pages
    if (request.nextUrl.pathname === '/admin' || request.nextUrl.pathname === '/admin/2fa') {
      return NextResponse.next();
    }

    // Require both session and 2FA verification for all other admin routes
    if (!session || session.value !== 'authenticated' || !twoFactorVerified || twoFactorVerified.value !== 'true') {
      // If session exists but 2FA not verified, redirect to 2FA
      if (session && session.value === 'authenticated' && (!twoFactorVerified || twoFactorVerified.value !== 'true')) {
        return NextResponse.redirect(new URL('/admin/2fa', request.url));
      }
      // Otherwise, redirect to login
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};