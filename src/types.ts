export type Category = 'Gadget' | 'Clothes' | 'Books' | 'Outros'

export type ItemStatus = 'quarantine' | 'rationalize' | 'purchased' | 'saved'

export interface QuarantineItem {
  id: string
  name: string
  price: number
  url: string
  category: Category
  startTime: number
  status: ItemStatus
}

export const CATEGORIES: Category[] = ['Gadget', 'Clothes', 'Books', 'Outros']

export const QUARANTINE_MS = 48 * 60 * 60 * 1000
