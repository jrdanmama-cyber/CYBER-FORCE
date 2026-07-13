import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that require authentication
const PROTECTED_ROUTES = ['/dashboard', '/admin'];

// Routes that are only accessible to unauthenticated users
const AUTH_ROUTES = ['/login', '/signup', '/forgot-password', '/reset-password'];

// Admin-only routes
const ADMIN_ROUTES = ['/admin'];

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const pathname = req.nextUrl.pathname;

  try {
    const supabase = createMiddlewareClient({ req, res });
    const {
      data: { session },
    } = await supabase.auth.getSession();

    const isAuthenticated = !!session?.user;

    // Redirect authenticated users away from auth pages
    if (isAuthenticated && AUTH_ROUTES.some((route) => pathname.startsWith(route))) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    // Redirect unauthenticated users away from protected pages
    if (!isAuthenticated && PROTECTED_ROUTES.some((route) => pathname.startsWith(route))) {
      const redirectUrl = new URL('/login', req.url);
      redirectUrl.searchParams.set('redirectTo', pathname);
      return NextResponse.redirect(redirectUrl);
    }

    // For admin routes, check if the user is an admin
    if (isAuthenticated && ADMIN_ROUTES.some((route) => pathname.startsWith(route))) {
      const { data: adminData } = await supabase
        .from('admins')
        .select('id, is_active')
        .eq('id', session.user.id)
        .single();

      if (!adminData || !adminData.is_active) {
        // Redirect non-admins to dashboard
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }
  } catch (e) {
    // On error, allow the request to proceed
    console.error('Middleware error:', e);
  }

  return res;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public|api).*)',
  ],
};
