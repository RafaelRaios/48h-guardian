import { useEffect, useState } from 'react'
import { QUARANTINE_MS } from '../types'

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return [hours, minutes, seconds]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}

export function useCountdown(startTime: number): { remainingMs: number; isExpired: boolean } {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  const endTime = startTime + QUARANTINE_MS
  const remainingMs = Math.max(0, endTime - now)

  return { remainingMs, isExpired: remainingMs === 0 }
}
