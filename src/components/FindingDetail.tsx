'use client';
import { useState } from 'react';

const SEV_COLORS: Record<string, string> = {
  CRITICAL: 'bg-red-600',
  HIGH: 'bg-red-500',
  MEDIUM: 'bg-orange-500',
  LOW: 'bg-yellow-500',
  INFO: 'bg-blue-500',
};

export default function FindingDetail({ finding, targetId }: { finding: any; targetId: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-3 p-4 text-left hover:bg-gray-800/30 transition-colors">
        <span className={`${SEV_COLORS[finding.severity]} text-white text-xs font-bold px-2 py-1 rounded flex-shrink-0`}>
          {finding.severity}
        </span>
        <span className="flex-1 text-sm font-medium">{finding.title}</span>
        {finding.exploitable && <span className="text-green-400 text-xs flex-shrink-0">EXPLOITABLE</span>}
        <span className="text-gray-500 text-xs">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="border-t border-gray-800 p-4 space-y-3 text-sm">
          <div>
            <span className="text-green-400 text-xs font-bold">CATEGORY: </span>
            <span className="text-gray-300">{finding.category}</span>
            {finding.exploitable && <span className="text-green-400 text-xs ml-2">| EXPLOITABLE: YES ⚡</span>}
          </div>
          <p className="text-gray-300">{finding.description}</p>

          {finding.evidence && (
            <div>
              <span className="text-green-400 text-xs font-bold">EVIDENCE:</span>
              <pre className="mt-1 bg-gray-950 border border-gray-800 rounded p-3 text-xs text-green-300 overflow-x-auto whitespace-pre-wrap">{finding.evidence}</pre>
            </div>
          )}

          {finding.remediation && (
            <div>
              <span className="text-red-400 text-xs font-bold">REMEDIATION:</span>
              <p className="mt-1 text-gray-300">{finding.remediation}</p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            {finding.proof_path && !finding.proof_too_large && (
              <a href={`/api/targets/${targetId}/proofs/${encodeURIComponent(finding.proof_path)}`} target="_blank" className="text-green-400 hover:text-green-300 text-xs underline">
                Download Proof
              </a>
            )}
            {finding.proof_too_large && (
              <a href={finding.target_url} target="_blank" rel="noopener" className="text-orange-400 hover:text-orange-300 text-xs underline">
                View on Target (proof too large to store)
              </a>
            )}
            <a href={finding.target_url} target="_blank" rel="noopener" className="text-blue-400 hover:text-blue-300 text-xs underline">
              Open URL
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
