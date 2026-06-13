import { useCallback, useState } from 'react'
import type { Category, QuarantineItem } from './types'
import { formatBRL } from './utils/compoundInterest'
import { getMockItems } from './utils/mockData'
import { Header } from './components/Header'
import { WishlistForm } from './components/WishlistForm'
import { QuarantineList } from './components/QuarantineList'

function generateId(): string {
  return crypto.randomUUID()
}

export default function App() {
  const [items, setItems] = useState<QuarantineItem[]>(() => getMockItems())

  const handleAddItem = useCallback(
    (data: { name: string; price: number; url: string; category: Category }) => {
      const newItem: QuarantineItem = {
        id: generateId(),
        ...data,
        startTime: Date.now(),
        status: 'quarantine',
      }
      setItems((prev) => [newItem, ...prev])
    },
    [],
  )

  const handleRationalize = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.status === 'quarantine'
          ? { ...item, status: 'rationalize' }
          : item,
      ),
    )
  }, [])

  const handlePurchase = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const handleSave = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'saved' } : item,
      ),
    )
  }, [])

  const savedTotal = items
    .filter((i) => i.status === 'saved')
    .reduce((sum, i) => sum + i.price, 0)

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat label="Em quarentena" value={items.filter((i) => i.status === 'quarantine').length} accent="indigo" />
          <Stat label="Aguardando decisão" value={items.filter((i) => i.status === 'rationalize').length} accent="amber" />
          <Stat label="Poupança acumulada" value={formatBRL(savedTotal)} accent="emerald" />
          <Stat label="Taxa de referência" value="0,8%" accent="slate" suffix=" a.m." />
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <WishlistForm onSubmit={handleAddItem} />
          <QuarantineList
            items={items}
            onRationalize={handleRationalize}
            onPurchase={handlePurchase}
            onSave={handleSave}
          />
        </div>
      </main>
    </div>
  )
}

function Stat({
  label,
  value,
  accent,
  suffix,
}: {
  label: string
  value: number | string
  accent: 'indigo' | 'amber' | 'emerald' | 'slate'
  suffix?: string
}) {
  const accentMap = {
    indigo: 'text-indigo-400',
    amber: 'text-amber-400',
    emerald: 'text-emerald-400',
    slate: 'text-slate-300',
  }

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-3">
      <p className="text-[10px] uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`mt-1 font-mono text-xl font-bold ${accentMap[accent]}`}>
        {value}
        {suffix && <span className="text-sm font-normal text-slate-500">{suffix}</span>}
      </p>
    </div>
  )
}
