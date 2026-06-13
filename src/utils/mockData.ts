import type { QuarantineItem } from '../types'
import { QUARANTINE_MS } from '../types'

const HOUR_MS = 60 * 60 * 1000

export function getMockItems(): QuarantineItem[] {
  const now = Date.now()

  return [
    {
      id: 'mock-1',
      name: 'Mechanical Keyboard',
      price: 650,
      url: 'https://example.com/keyboard',
      category: 'Gadget',
      startTime: now - (25 * HOUR_MS),
      status: 'quarantine',
    },
    {
      id: 'mock-2',
      name: 'Jaqueta Impermeável',
      price: 289.9,
      url: 'https://example.com/jacket',
      category: 'Clothes',
      startTime: now - (40 * HOUR_MS),
      status: 'quarantine',
    },
  ]
}

export function getRemainingMs(item: QuarantineItem): number {
  const endTime = item.startTime + QUARANTINE_MS
  return Math.max(0, endTime - Date.now())
}
