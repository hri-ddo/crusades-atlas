import type { JourneyPayload, QuizAnswerResponse } from '../types/crusades'

const API_BASE = '/api/v1'

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const detail = await response.text()
    throw new Error(detail || `Request failed (${response.status})`)
  }
  return response.json() as Promise<T>
}

export async function fetchJourney(): Promise<JourneyPayload> {
  const response = await fetch(`${API_BASE}/journey`)
  return readJson<JourneyPayload>(response)
}

export async function submitQuizAnswer(
  locationId: string,
  selectedIndex: number,
): Promise<QuizAnswerResponse> {
  const response = await fetch(`${API_BASE}/quiz/${locationId}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ selectedIndex }),
  })
  return readJson<QuizAnswerResponse>(response)
}
