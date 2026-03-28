import { getSupabase } from '@/lib/supabase';
import { requireAuth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }: { params: Promise<{ id: string; path: string[] }> }) {
  const denied = await requireAuth();
  if (denied) return denied;
  const { id, path } = await params;
  const proofPath = path.join('/');
  const sb = getSupabase();
  const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || 'proofs';

  const { data, error } = await sb.storage.from(bucket).download(proofPath);
  if (error || !data) return NextResponse.json({ error: error?.message || 'Not found' }, { status: 404 });

  const filename = proofPath.split('/').pop() || 'proof';
  return new NextResponse(data, {
    headers: {
      'Content-Type': data.type || 'application/octet-stream',
      'Content-Disposition': `inline; filename="${filename}"`,
      'Cache-Control': 'private, max-age=3600',
    },
  });
}
