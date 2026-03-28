import { getSupabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }: { params: Promise<{ id: string; path: string[] }> }) {
  const { id, path } = await params;
  const proofPath = path.join('/');
  const sb = getSupabase();
  const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || 'proofs';
  const { data, error } = await sb.storage.from(bucket).createSignedUrl(proofPath, 3600);
  if (error || !data) return NextResponse.json({ error: error?.message || 'Not found' }, { status: 404 });
  return NextResponse.redirect(data.signedUrl);
}
