import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isPublicRoute = createRouteMatcher(['/sign-in(.*)', '/unauthorized(.*)']);

export default clerkMiddleware(async (auth, request) => {
  if (isPublicRoute(request)) return;

  // Force login for all other routes
  const session = await auth.protect();

  // Check email against allowed list
  const allowedRaw = process.env.ALLOWED_EMAILS || '';
  const allowedEmails = allowedRaw
    .split(',')
    .map(e => e.trim().toLowerCase())
    .filter(Boolean);

  if (allowedEmails.length > 0) {
    const userEmail = session.sessionClaims?.email as string | undefined;

    if (!userEmail || !allowedEmails.includes(userEmail.toLowerCase())) {
      // Redirect unauthorized users
      const url = new URL('/unauthorized', request.url);
      return NextResponse.redirect(url);
    }
  }
});

export const config = {
  matcher: ['/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)'],
};
