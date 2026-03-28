import { getSupabase } from '@/lib/supabase';
import { requireAuth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const denied = await requireAuth();
  if (denied) return denied;

  const { url, priority } = await req.json();
  if (!url) return NextResponse.json({ error: 'URL is required' }, { status: 400 });
  const sb = getSupabase();
  const { data, error } = await sb.from('targets').insert({ url, priority: priority ?? 10 }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}
