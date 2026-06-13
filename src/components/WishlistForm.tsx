import { useState, type FormEvent } from 'react'
import { PlusCircle } from 'lucide-react'
import type { Category } from '../types'
import { CATEGORIES } from '../types'
import { calculateOpportunityCost, formatBRL } from '../utils/compoundInterest'
import { OpportunityCostChart } from './OpportunityCostChart'

interface WishlistFormProps {
  onSubmit: (data: {
    name: string
    price: number
    url: string
    category: Category
  }) => void
}

export function WishlistForm({ onSubmit }: WishlistFormProps) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [url, setUrl] = useState('')
  const [category, setCategory] = useState<Category>('Gadget')

  const previewPrice = parseFloat(price.replace(',', '.')) || 0
  const preview = previewPrice > 0 ? calculateOpportunityCost(previewPrice) : null

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const parsedPrice = parseFloat(price.replace(',', '.'))
    if (!name.trim() || !parsedPrice || parsedPrice <= 0) return

    onSubmit({
      name: name.trim(),
      price: parsedPrice,
      url: url.trim(),
      category,
    })

    setName('')
    setPrice('')
    setUrl('')
    setCategory('Gadget')
  }

  return (
    <section className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="mb-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          Novo Impulso
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Registre o desejo e inicie a quarentena de 48 horas.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-400">
            Nome do Item
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Mechanical Keyboard"
            className="w-full rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50"
            required
          />
        </div>

        <div>
          <label htmlFor="price" className="mb-1.5 block text-xs font-medium text-slate-400">
            Preço (R$)
          </label>
          <input
            id="price"
            type="text"
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="650,00"
            className="w-full rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2.5 font-mono text-sm text-slate-100 placeholder:text-slate-600 outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50"
            required
          />
        </div>

        <div>
          <label htmlFor="url" className="mb-1.5 block text-xs font-medium text-slate-400">
            URL do Link
          </label>
          <input
            id="url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://..."
            className="w-full rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50"
          />
        </div>

        <div>
          <label htmlFor="category" className="mb-1.5 block text-xs font-medium text-slate-400">
            Categoria
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98]"
        >
          <PlusCircle className="h-4 w-4" />
          Iniciar Quarentena de 48h
        </button>
      </form>

      {preview && (
        <div className="mt-6 border-t border-slate-800 pt-6">
          <p className="mb-3 text-xs text-slate-500">
            Preview ao vivo · {formatBRL(previewPrice)} investido a 0,8% a.m.
          </p>
          <OpportunityCostChart price={previewPrice} />
        </div>
      )}
    </section>
  )
}
