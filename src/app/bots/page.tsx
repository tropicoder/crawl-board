import { getSupabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function BotsPage() {
  const sb = getSupabase();
  const { data: bots } = await sb.from('bots').select('*').order('last_heartbeat', { ascending: false });

  // Fetch current target URLs for bots
  const botsWithTargets = await Promise.all(
    (bots || []).map(async (bot: any) => {
      let targetUrl = null;
      if (bot.current_target_id) {
        const { data } = await sb.from('targets').select('url').eq('id', bot.current_target_id).single();
        targetUrl = data?.url;
      }
      return { ...bot, targetUrl };
    })
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Bots</h2>
      <div className="grid gap-4">
        {botsWithTargets.map((bot: any) => {
          const lastSeen = new Date(bot.last_heartbeat);
          const ago = Math.round((Date.now() - lastSeen.getTime()) / 60000);
          const alive = ago < 10;

          return (
            <div key={bot.bot_id} className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-center gap-4">
              <div className={`w-3 h-3 rounded-full flex-shrink-0 ${alive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <div className="flex-1 min-w-0">
                <div className="font-medium">{bot.bot_id}</div>
                <div className="text-xs text-gray-400">{bot.hostname}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-300 truncate max-w-xs">{bot.targetUrl || 'Idle'}</div>
                <div className="text-xs text-gray-500">Last seen: {ago < 1 ? 'just now' : `${ago}m ago`}</div>
              </div>
            </div>
          );
        })}
        {(!bots || bots.length === 0) && (
          <p className="text-gray-500 text-sm">No bots registered yet. Start a crawler instance to auto-register.</p>
        )}
      </div>
    </div>
  );
}
