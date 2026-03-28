interface Props {
  finding: {
    id: string;
    severity: string;
    title: string;
    category: string;
    target_url: string;
    exploitable: boolean;
    created_at: string;
  };
}

const SEV_COLORS: Record<string, string> = {
  CRITICAL: 'bg-red-600',
  HIGH: 'bg-red-500',
  MEDIUM: 'bg-orange-500',
  LOW: 'bg-yellow-500',
  INFO: 'bg-blue-500',
};

export default function FindingRow({ finding }: Props) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded p-3 flex items-center gap-3">
      <span className={`${SEV_COLORS[finding.severity] || 'bg-gray-500'} text-white text-xs font-bold px-2 py-1 rounded`}>
        {finding.severity}
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{finding.title}</div>
        <div className="text-xs text-gray-500">{finding.category} — {finding.target_url}</div>
      </div>
      {finding.exploitable && <span className="text-green-400 text-xs">EXPLOITABLE</span>}
      <span className="text-gray-500 text-xs">{new Date(finding.created_at).toLocaleDateString()}</span>
    </div>
  );
}
