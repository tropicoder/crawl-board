import { getSupabase } from '@/lib/supabase';
import AddTargetForm from '@/components/AddTargetForm';
import TargetActions from '@/components/TargetActions';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-gray-600',
  in_progress: 'bg-blue-600',
  done: 'bg-green-600',
  failed: 'bg-red-600',
};

export default async function TargetsPage() {
  const sb = getSupabase();
  const { data: targets } = await sb.from('targets').select('*').order('created_at', { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Targets</h2>
        <AddTargetForm />
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-800/50">
            <tr>
              <th className="text-left p-3 text-gray-400 font-medium">URL</th>
              <th className="text-left p-3 text-gray-400 font-medium">Status</th>
              <th className="text-left p-3 text-gray-400 font-medium">Bot</th>
              <th className="text-left p-3 text-gray-400 font-medium">Priority</th>
              <th className="text-left p-3 text-gray-400 font-medium">Created</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {(targets || []).map((t: any) => (
              <tr key={t.id} className="hover:bg-gray-800/30 transition-colors">
                <td className="p-3">
                  <Link href={`/targets/${t.id}`} className="text-green-400 hover:underline">{t.url}</Link>
                </td>
                <td className="p-3">
                  <span className={`${STATUS_COLORS[t.status] || 'bg-gray-600'} text-white text-xs px-2 py-1 rounded`}>{t.status}</span>
                </td>
                <td className="p-3 text-gray-400">{t.bot_id || '-'}</td>
                <td className="p-3 text-gray-400">{t.priority}</td>
                <td className="p-3 text-gray-400">{new Date(t.created_at).toLocaleDateString()}</td>
                <td className="p-3"><TargetActions targetId={t.id} status={t.status} /></td>
              </tr>
            ))}
            {(!targets || targets.length === 0) && (
              <tr><td colSpan={6} className="p-6 text-center text-gray-500">No targets yet. Click &quot;+ Add Target&quot; to get started.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
