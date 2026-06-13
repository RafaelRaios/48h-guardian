import { useEffect } from 'react'
import {
  Clock,
  ExternalLink,
  Lock,
  PiggyBank,
  ShoppingBag,
  Unlock,
} from 'lucide-react'
import type { QuarantineItem } from '../types'
import { formatBRL } from '../utils/compoundInterest'
import { formatCountdown, useCountdown } from '../hooks/useCountdown'
import { OpportunityCostChart } from './OpportunityCostChart'

interface QuarantineCardProps {
  item: QuarantineItem
  onRationalize: (id: string) => void
  onPurchase: (id: string) => void
  onSave: (id: string) => void
}

const categoryColors: Record<QuarantineItem['category'], string> = {
  Gadget: 'bg-indigo-500/15 text-indigo-300 ring-indigo-500/30',
  Clothes: 'bg-violet-500/15 text-violet-300 ring-violet-500/30',
  Books: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  Outros: 'bg-slate-500/15 text-slate-300 ring-slate-500/30',
}

export function QuarantineCard({
  item,
  onRationalize,
  onPurchase,
  onSave,
}: QuarantineCardProps) {
  const { remainingMs, isExpired } = useCountdown(item.startTime)
  const isRationalize = item.status === 'rationalize' || (item.status === 'quarantine' && isExpired)

  useEffect(() => {
    if (item.status === 'quarantine' && isExpired) {
      onRationalize(item.id)
    }
  }, [item.status, isExpired, item.id, onRationalize])

  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-slate-700">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-base font-semibold text-slate-100">{item.name}</h3>
            <span
              className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ring-1 ${categoryColors[item.category]}`}
            >
              {item.category}
            </span>
          </div>
          <p className="mt-1 font-mono text-lg font-semibold text-emerald-400">
            {formatBRL(item.price)}
          </p>
        </div>

        <div className="shrink-0 text-right">
          {isRationalize ? (
            <div className="flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2">
              <Unlock className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-xs font-semibold uppercase tracking-wide text-amber-300">
                Racionalize
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2">
              <Clock className="h-3.5 w-3.5 text-indigo-400" />
              <span className="font-mono text-sm font-bold tabular-nums text-indigo-300">
                {formatCountdown(remainingMs)}
              </span>
            </div>
          )}
        </div>
      </div>

      <OpportunityCostChart price={item.price} />

      <div className="mt-4 flex flex-wrap gap-2">
        {isRationalize ? (
          <>
            <button
              type="button"
              onClick={() => onPurchase(item.id)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-700"
            >
              <ShoppingBag className="h-4 w-4" />
              Liberar Compra
            </button>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-700"
              >
                <ExternalLink className="h-4 w-4" />
                Acessar Link
              </a>
            )}
            <button
              type="button"
              onClick={() => onSave(item.id)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <PiggyBank className="h-4 w-4" />
              Desistir e Poupar
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-700/50 bg-slate-800/40 px-4 py-2.5 text-sm font-medium text-slate-500 opacity-60"
          >
            <Lock className="h-4 w-4" />
            Buy / Access Link — Bloqueado
          </button>
        )}
      </div>
    </article>
  )
}
