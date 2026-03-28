import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

/**
 * Verify that the current request is from an authenticated AND authorized user.
 * Returns null if authorized, or a NextResponse 403 if not.
 */
export async function requireAuth(): Promise<NextResponse | null> {
  const session = await auth();

  if (!session.userId) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const allowedRaw = process.env.ALLOWED_EMAILS || '';
  const allowedEmails = allowedRaw
    .split(',')
    .map(e => e.trim().toLowerCase())
    .filter(Boolean);

  if (allowedEmails.length > 0) {
    const email = session.sessionClaims?.email as string | undefined;
    if (!email || !allowedEmails.includes(email.toLowerCase())) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  }

  return null;
}
