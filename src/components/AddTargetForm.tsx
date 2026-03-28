'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddTargetForm() {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [priority, setPriority] = useState(10);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/targets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, priority }),
    });
    setUrl('');
    setPriority(0);
    setOpen(false);
    setLoading(false);
    router.refresh();
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm transition-colors">
        + Add Target
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" required
        className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm w-80 focus:border-green-500 focus:outline-none" />
      <input type="number" value={priority} onChange={e => setPriority(+e.target.value)}
        className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm w-20 focus:border-green-500 focus:outline-none" placeholder="0" />
      <button type="submit" disabled={loading} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm disabled:opacity-50 transition-colors">
        {loading ? '...' : 'Add'}
      </button>
      <button type="button" onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-200 px-2">✕</button>
    </form>
  );
}
