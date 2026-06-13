import { Shield } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-slate-800/80 bg-slate-900/50 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 ring-1 ring-indigo-500/30">
          <Shield className="h-5 w-5 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-100">
            O Guardião 48h
          </h1>
          <p className="text-xs text-slate-500">
            Intervenção comportamental · período de resfriamento
          </p>
        </div>
        <div className="ml-auto hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="font-mono text-xs text-slate-400">0,8% a.m. · juros reais</span>
        </div>
      </div>
    </header>
  )
}
