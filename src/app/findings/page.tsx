import { getSupabase } from '@/lib/supabase';
import FindingRow from '@/components/FindingRow';

export const dynamic = 'force-dynamic';

export default async function FindingsPage() {
  const sb = getSupabase();
  const { data: findings } = await sb.from('findings').select('*').order('created_at', { ascending: false }).limit(200);

  const critical = findings?.filter((f: any) => f.severity === 'CRITICAL') || [];
  const high = findings?.filter((f: any) => f.severity === 'HIGH') || [];
  const medium = findings?.filter((f: any) => f.severity === 'MEDIUM') || [];
  const low = findings?.filter((f: any) => f.severity === 'LOW') || [];
  const info = findings?.filter((f: any) => f.severity === 'INFO') || [];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">All Findings</h2>

      {critical.length > 0 && (
        <section className="mb-6">
          <h3 className="text-red-600 font-semibold mb-2">Critical ({critical.length})</h3>
          <div className="space-y-2">{critical.map((f: any) => <FindingRow key={f.id} finding={f} />)}</div>
        </section>
      )}
      {high.length > 0 && (
        <section className="mb-6">
          <h3 className="text-red-400 font-semibold mb-2">High ({high.length})</h3>
          <div className="space-y-2">{high.map((f: any) => <FindingRow key={f.id} finding={f} />)}</div>
        </section>
      )}
      {medium.length > 0 && (
        <section className="mb-6">
          <h3 className="text-orange-400 font-semibold mb-2">Medium ({medium.length})</h3>
          <div className="space-y-2">{medium.map((f: any) => <FindingRow key={f.id} finding={f} />)}</div>
        </section>
      )}
      {low.length > 0 && (
        <section className="mb-6">
          <h3 className="text-yellow-400 font-semibold mb-2">Low ({low.length})</h3>
          <div className="space-y-2">{low.map((f: any) => <FindingRow key={f.id} finding={f} />)}</div>
        </section>
      )}
      {info.length > 0 && (
        <section className="mb-6">
          <h3 className="text-blue-400 font-semibold mb-2">Info ({info.length})</h3>
          <div className="space-y-2">{info.map((f: any) => <FindingRow key={f.id} finding={f} />)}</div>
        </section>
      )}

      {(!findings || findings.length === 0) && (
        <p className="text-gray-500 text-sm">No findings yet.</p>
      )}
    </div>
  );
}
