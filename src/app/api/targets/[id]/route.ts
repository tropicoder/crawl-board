import { getSupabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sb = getSupabase();
  // Delete related data first (respects FK constraints)
  await sb.from('findings').delete().eq('target_id', id);
  await sb.from('subdomains').delete().eq('target_id', id);
  await sb.from('scan_reports').delete().eq('target_id', id);
  await sb.from('targets').delete().eq('id', id);
  return NextResponse.json({ ok: true });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const sb = getSupabase();
  const { error } = await sb.from('targets').update(body).eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
