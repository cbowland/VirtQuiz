import { useState } from 'react';

interface ResponseFormProps {
  onSubmit: (rating: number, comment: string) => Promise<void>;
  isSubmitting: boolean;
}

export default function ResponseForm({ onSubmit, isSubmitting }: ResponseFormProps) {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(rating, comment);
    setComment('');
    setRating(5);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Rating */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Rating
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={1}
            max={10}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <span className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-600 text-white text-lg font-bold shadow-lg">
            {rating}
          </span>
        </div>
        <div className="flex justify-between mt-1 text-xs text-gray-400 px-0.5">
          <span>1</span>
          <span>5</span>
          <span>10</span>
        </div>
      </div>

      {/* Comment */}
      <div>
        <label htmlFor="comment" className="block text-sm font-semibold text-gray-700 mb-2">
          Comments <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="comment"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts…"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm
                     focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200
                     transition-all resize-none placeholder:text-gray-400"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white
                   shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400
                   focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed
                   cursor-pointer"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Submitting…
          </span>
        ) : (
          'Submit Response'
        )}
      </button>
    </form>
  );
}
