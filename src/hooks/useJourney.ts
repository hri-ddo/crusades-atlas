import { useEffect, useState } from 'react'
import { fetchJourney } from '../api/client'
import type { JourneyPayload } from '../types/crusades'

interface JourneyState {
  data: JourneyPayload | null
  loading: boolean
  error: string | null
}

export function useJourney(): JourneyState {
  const [data, setData] = useState<JourneyPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    fetchJourney()
      .then((payload) => {
        if (!cancelled) {
          setData(payload)
          setError(null)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : 'Could not load crusade data.'
          setError(message)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { data, loading, error }
}
