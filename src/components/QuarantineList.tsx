import { ShieldOff } from 'lucide-react'
import type { QuarantineItem } from '../types'
import { QuarantineCard } from './QuarantineCard'

interface QuarantineListProps {
  items: QuarantineItem[]
  onRationalize: (id: string) => void
  onPurchase: (id: string) => void
  onSave: (id: string) => void
}

export function QuarantineList({
  items,
  onRationalize,
  onPurchase,
  onSave,
}: QuarantineListProps) {
  const activeItems = items.filter(
    (item) => item.status === 'quarantine' || item.status === 'rationalize',
  )

  return (
    <section className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Quarentena Ativa
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {activeItems.length} item{activeItems.length !== 1 ? 's' : ''} em monitoramento
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5">
          <span className="font-mono text-xs text-slate-400">48:00:00</span>
        </div>
      </div>

      {activeItems.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-slate-800 py-16 text-center">
          <ShieldOff className="mb-3 h-8 w-8 text-slate-600" />
          <p className="text-sm text-slate-500">Nenhum item em quarentena.</p>
          <p className="mt-1 text-xs text-slate-600">
            Adicione um impulso para iniciar o countdown.
          </p>
        </div>
      ) : (
        <div className="space-y-4 overflow-y-auto pr-1">
          {activeItems.map((item) => (
            <QuarantineCard
              key={item.id}
              item={item}
              onRationalize={onRationalize}
              onPurchase={onPurchase}
              onSave={onSave}
            />
          ))}
        </div>
      )}
    </section>
  )
}
