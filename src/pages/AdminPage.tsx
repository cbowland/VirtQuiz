import { useState } from 'react';
import { deleteAllResponses, getResponses } from '../api';

export default function AdminPage() {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [responseCount, setResponseCount] = useState<number | null>(null);

  // Fetch count on first render
  useState(() => {
    getResponses()
      .then((data) => setResponseCount(data.length))
      .catch(() => setResponseCount(null));
  });

  const handleReset = async () => {
    setIsDeleting(true);
    setStatus(null);
    try {
      await deleteAllResponses();
      setResponseCount(0);
      setStatus({ type: 'success', message: 'All responses have been deleted successfully.' });
      setShowConfirm(false);
    } catch {
      setStatus({ type: 'error', message: 'Failed to delete responses. Please try again.' });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50">
      {/* Header */}
      <header className="border-b border-gray-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-10">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Admin Panel</h1>
            <p className="text-xs text-gray-500">Virt Vibes Check — Management</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 sm:px-6 py-8">
        {/* Status banner */}
        {status && (
          <div
            className={`mb-6 rounded-xl border px-4 py-3 text-sm flex items-center gap-2 ${
              status.type === 'success'
                ? 'border-green-200 bg-green-50 text-green-700'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              {status.type === 'success' ? (
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              ) : (
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              )}
            </svg>
            {status.message}
          </div>
        )}

        {/* Reset card */}
        <section className="rounded-2xl border border-gray-200/60 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-1">Reset Application Data</h2>
          <p className="text-sm text-gray-500 mb-4">
            This will permanently delete all submitted responses. The application will continue running — no restart required.
          </p>

          {responseCount !== null && (
            <div className="mb-6 rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-gray-600">Current responses stored</span>
              <span className="text-lg font-bold text-gray-800">{responseCount}</span>
            </div>
          )}

          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="w-full rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white
                         shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400
                         focus:ring-offset-2 transition-all cursor-pointer"
            >
              Delete All Responses
            </button>
          ) : (
            <div className="space-y-3">
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Are you sure? This action cannot be undone.
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  disabled={isDeleting}
                  className="flex-1 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold
                             text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2
                             focus:ring-gray-300 focus:ring-offset-2 transition-all cursor-pointer
                             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  disabled={isDeleting}
                  className="flex-1 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white
                             shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400
                             focus:ring-offset-2 transition-all cursor-pointer
                             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Deleting…
                    </span>
                  ) : (
                    'Yes, Delete Everything'
                  )}
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
