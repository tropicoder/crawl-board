'use client';
import { useRouter } from 'next/navigation';

export default function TargetActions({ targetId, status }: { targetId: string; status: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm('Delete this target and all its data?')) return;
    await fetch(`/api/targets/${targetId}`, { method: 'DELETE' });
    router.refresh();
  }

  async function handleReset() {
    await fetch(`/api/targets/${targetId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'pending', bot_id: null }),
    });
    router.refresh();
  }

  return (
    <div className="flex gap-2">
      {(status === 'done' || status === 'failed') && (
        <button onClick={handleReset} className="text-blue-400 hover:text-blue-300 text-xs transition-colors">Rescan</button>
      )}
      <button onClick={handleDelete} className="text-red-400 hover:text-red-300 text-xs transition-colors">Delete</button>
    </div>
  );
}
