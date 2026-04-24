import type { QuizResponse } from '../types';

interface ResponseListProps {
  responses: QuizResponse[];
}

function ratingColor(rating: number): string {
  if (rating <= 3) return 'bg-red-100 text-red-700';
  if (rating <= 6) return 'bg-amber-100 text-amber-700';
  return 'bg-green-100 text-green-700';
}

function timeAgo(dateStr: string): string {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function ResponseList({ responses }: ResponseListProps) {
  const sorted = [...responses].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (sorted.length === 0) {
    return (
      <p className="text-center text-gray-400 text-sm py-8">
        No responses submitted yet.
      </p>
    );
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto pr-1 custom-scrollbar">
      {sorted.map((r) => (
        <div
          key={r.id}
          className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm
                     hover:shadow-md transition-shadow"
        >
          <span
            className={`flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg text-sm font-bold ${ratingColor(
              r.rating
            )}`}
          >
            {r.rating}
          </span>
          <div className="min-w-0 flex-1">
            {r.comment ? (
              <p className="text-sm text-gray-700 leading-relaxed">{r.comment}</p>
            ) : (
              <p className="text-sm text-gray-400 italic">No comment</p>
            )}
            <p className="text-xs text-gray-400 mt-1">{timeAgo(r.createdAt)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
