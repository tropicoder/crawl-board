interface Props {
  value: number;
  label: string;
  color: 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'gray' | 'cyan' | 'purple';
  small?: boolean;
}

const COLORS = {
  red:    { text: 'text-red-500',    bg: 'bg-red-500' },
  orange: { text: 'text-orange-500', bg: 'bg-orange-500' },
  yellow: { text: 'text-yellow-500', bg: 'bg-yellow-500' },
  green:  { text: 'text-green-500',  bg: 'bg-green-500' },
  blue:   { text: 'text-blue-500',   bg: 'bg-blue-500' },
  gray:   { text: 'text-gray-400',   bg: 'bg-gray-500' },
  cyan:   { text: 'text-cyan-500',   bg: 'bg-cyan-500' },
  purple: { text: 'text-purple-500', bg: 'bg-purple-500' },
};

export default function StatsCard({ value, label, color, small }: Props) {
  const c = COLORS[color];
  return (
    <div className={`bg-gray-900 border border-gray-800 rounded-lg ${small ? 'p-3' : 'p-6'} flex flex-col items-center relative overflow-hidden`}>
      <span className={`${c.text} font-bold ${small ? 'text-2xl' : 'text-4xl'}`}>{value}</span>
      <span className="text-gray-400 text-xs mt-1 uppercase tracking-wider">{label}</span>
      <div className={`absolute bottom-0 left-0 right-0 h-1 ${c.bg}`} />
    </div>
  );
}
