import { getSupabase } from '@/lib/supabase';
import FindingDetail from '@/components/FindingDetail';
import StatsCard from '@/components/StatsCard';

export const dynamic = 'force-dynamic';

export default async function TargetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sb = getSupabase();

  const [
    { data: target },
    { data: subdomains },
    { data: findings },
    { data: report },
  ] = await Promise.all([
    sb.from('targets').select('*').eq('id', id).single(),
    sb.from('subdomains').select('*').eq('target_id', id).order('subdomain'),
    sb.from('findings').select('*').eq('target_id', id).order('severity'),
    sb.from('scan_reports').select('*').eq('target_id', id).order('finished_at', { ascending: false }).limit(1).single(),
  ]);

  if (!target) return <div className="text-gray-500">Target not found</div>;

  const critical = findings?.filter((f: any) => f.severity === 'CRITICAL') || [];
  const high = findings?.filter((f: any) => f.severity === 'HIGH') || [];
  const medium = findings?.filter((f: any) => f.severity === 'MEDIUM') || [];
  const low = findings?.filter((f: any) => f.severity === 'LOW') || [];
  const info = findings?.filter((f: any) => f.severity === 'INFO') || [];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">{target.url}</h2>
      <div className="flex gap-4 text-sm text-gray-400 mb-6">
        <span>Status: <span className="text-white">{target.status}</span></span>
        <span>Bot: <span className="text-white">{target.bot_id || '-'}</span></span>
        {report && <span>Duration: <span className="text-white">{report.duration_s}s</span></span>}
        {report && <span>Pages: <span className="text-white">{report.pages_crawled}</span></span>}
      </div>

      {/* Stats summary */}
      {report && (
        <div className="grid grid-cols-4 gap-4 mb-8">
          <StatsCard value={report.stats_high || 0} label="HIGH" color="red" small />
          <StatsCard value={report.stats_medium || 0} label="MEDIUM" color="orange" small />
          <StatsCard value={report.stats_low || 0} label="LOW" color="yellow" small />
          <StatsCard value={report.stats_total || 0} label="TOTAL" color="green" small />
        </div>
      )}

      {/* Subdomains */}
      {subdomains && subdomains.length > 0 && (
        <section className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Subdomains ({subdomains.length})</h3>
          <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-800/50">
                <tr>
                  <th className="text-left p-2 text-gray-400">Subdomain</th>
                  <th className="text-left p-2 text-gray-400">IP</th>
                  <th className="text-left p-2 text-gray-400">HTTP</th>
                  <th className="text-left p-2 text-gray-400">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {subdomains.map((s: any) => (
                  <tr key={s.id} className="hover:bg-gray-800/30">
                    <td className="p-2 text-green-400">{s.subdomain}</td>
                    <td className="p-2 text-gray-300 font-mono text-xs">{s.ip || '-'}</td>
                    <td className="p-2 text-gray-300">{s.http_status || '-'}</td>
                    <td className="p-2 text-gray-500 text-xs">{s.discovered_via}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Findings by severity */}
      {critical.length > 0 && <FindingSection title="Critical" findings={critical} targetId={id} />}
      {high.length > 0 && <FindingSection title="High Severity" findings={high} targetId={id} />}
      {medium.length > 0 && <FindingSection title="Medium Severity" findings={medium} targetId={id} />}
      {low.length > 0 && <FindingSection title="Low Severity" findings={low} targetId={id} />}
      {info.length > 0 && <FindingSection title="Informational" findings={info} targetId={id} />}

      {(!findings || findings.length === 0) && (
        <p className="text-gray-500 text-sm">No findings for this target yet.</p>
      )}
    </div>
  );
}

function FindingSection({ title, findings, targetId }: { title: string; findings: any[]; targetId: string }) {
  return (
    <section className="mb-8">
      <h3 className="text-lg font-semibold mb-3">{title} ({findings.length})</h3>
      <div className="space-y-3">
        {findings.map((f: any) => <FindingDetail key={f.id} finding={f} targetId={targetId} />)}
      </div>
    </section>
  );
}
