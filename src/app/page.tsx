import { getSupabase } from '@/lib/supabase';
import StatsCard from '@/components/StatsCard';
import FindingRow from '@/components/FindingRow';

export const dynamic = 'force-dynamic';

export default async function OverviewPage() {
  const sb = getSupabase();

  const [
    { count: totalTargets },
    { count: pendingTargets },
    { count: activeTargets },
    { count: doneTargets },
    { count: totalBots },
    { count: highFindings },
    { count: medFindings },
    { count: lowFindings },
    { count: totalFindings },
    { data: recentFindings },
  ] = await Promise.all([
    sb.from('targets').select('*', { count: 'exact', head: true }),
    sb.from('targets').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    sb.from('targets').select('*', { count: 'exact', head: true }).eq('status', 'in_progress'),
    sb.from('targets').select('*', { count: 'exact', head: true }).eq('status', 'done'),
    sb.from('bots').select('*', { count: 'exact', head: true }),
    sb.from('findings').select('*', { count: 'exact', head: true }).eq('severity', 'HIGH'),
    sb.from('findings').select('*', { count: 'exact', head: true }).eq('severity', 'MEDIUM'),
    sb.from('findings').select('*', { count: 'exact', head: true }).eq('severity', 'LOW'),
    sb.from('findings').select('*', { count: 'exact', head: true }),
    sb.from('findings').select('*').order('created_at', { ascending: false }).limit(10),
  ]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Overview</h2>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatsCard value={highFindings || 0} label="HIGH" color="red" />
        <StatsCard value={medFindings || 0} label="MEDIUM" color="orange" />
        <StatsCard value={lowFindings || 0} label="LOW" color="yellow" />
        <StatsCard value={totalFindings || 0} label="TOTAL" color="green" />
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatsCard value={totalTargets || 0} label="Targets" color="blue" small />
        <StatsCard value={pendingTargets || 0} label="Pending" color="gray" small />
        <StatsCard value={activeTargets || 0} label="Active" color="cyan" small />
        <StatsCard value={totalBots || 0} label="Bots" color="purple" small />
      </div>

      <h3 className="text-lg font-semibold mb-4">Recent Findings</h3>
      <div className="space-y-2">
        {(recentFindings || []).map((f: any) => <FindingRow key={f.id} finding={f} />)}
        {(!recentFindings || recentFindings.length === 0) && (
          <p className="text-gray-500 text-sm">No findings yet. Add targets and start a crawler bot.</p>
        )}
      </div>
    </div>
  );
}
