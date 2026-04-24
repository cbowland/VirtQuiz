import type { QuizResponse } from './types';

const BASE_URL = '/api';

export async function getResponses(): Promise<QuizResponse[]> {
  const res = await fetch(`${BASE_URL}/responses`);
  if (!res.ok) throw new Error('Failed to fetch responses');
  return res.json();
}

export async function postResponse(
  rating: number,
  comment: string
): Promise<QuizResponse> {
  const res = await fetch(`${BASE_URL}/responses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rating, comment }),
  });
  if (!res.ok) throw new Error('Failed to submit response');
  return res.json();
}

export async function deleteAllResponses(): Promise<void> {
  const res = await fetch(`${BASE_URL}/responses`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete responses');
}
