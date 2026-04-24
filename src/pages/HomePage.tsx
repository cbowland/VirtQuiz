import { useEffect, useState, useCallback } from 'react';
import ResponseForm from '../components/ResponseForm';
import RatingChart from '../components/RatingChart';
import ResponseList from '../components/ResponseList';
import { getResponses, postResponse } from '../api';
import type { QuizResponse } from '../types';

export default function HomePage() {
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchResponses = useCallback(async () => {
    try {
      const data = await getResponses();
      setResponses(data);
      setError(null);
    } catch {
      setError('Could not load responses. Is the server running?');
    }
  }, []);

  useEffect(() => {
    fetchResponses();
  }, [fetchResponses]);

  const handleSubmit = async (rating: number, comment: string) => {
    setIsSubmitting(true);
    try {
      await postResponse(rating, comment);
      await fetchResponses();
      setError(null);
    } catch {
      setError('Failed to submit your response. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Header */}
      <header className="border-b border-gray-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Virt Vibes Check</h1>
            <p className="text-xs text-gray-500">How do you feel about running virtual machines in Kubernetes?</p>
          </div>
          <div className="ml-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
              {responses.length} response{responses.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Error banner */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left column — Form */}
          <section className="rounded-2xl border border-gray-200/60 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">Add Your Thoughts</h2>
            <p className="text-sm text-gray-500 mb-6">
              Pick a value from 1 (I think this is crazy) to 10 (already running in production) and optionally leave a comment.
            </p>
            <ResponseForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
          </section>

          {/* Right column — Chart */}
          <section className="rounded-2xl border border-gray-200/60 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">Live Vibe Check</h2>
            <RatingChart responses={responses} />
          </section>
        </div>

        {/* Responses list */}
        <section className="mt-8 rounded-2xl border border-gray-200/60 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-1">Recent Responses</h2>
          <p className="text-sm text-gray-500 mb-4">
            All submissions from every user, newest first.
          </p>
          <ResponseList responses={responses} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200/60 mt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-gray-400">
          Virt Vibes Check &copy; {new Date().getFullYear()} — Built with React, Tailwind CSS &amp; Recharts
        </div>
      </footer>
    </>
  );
}
