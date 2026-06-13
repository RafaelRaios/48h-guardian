import { calculateOpportunityCost, formatBRL } from '../utils/compoundInterest'

interface OpportunityCostChartProps {
  price: number
}

const CHART_HEIGHT = 80
const BAR_WIDTH = 36
const GAP = 28

export function OpportunityCostChart({ price }: OpportunityCostChartProps) {
  const { current, threeYears, fiveYears } = calculateOpportunityCost(price)
  const maxValue = fiveYears * 1.1

  const bars = [
    { label: 'Hoje', value: current, color: '#64748b' },
    { label: '3 anos', value: threeYears, color: '#818cf8' },
    { label: '5 anos', value: fiveYears, color: '#34d399' },
  ]

  const chartWidth = bars.length * BAR_WIDTH + (bars.length - 1) * GAP + 40

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Custo de Oportunidade
        </span>
        <span className="font-mono text-[10px] text-slate-600">FV = PV × (1 + 0,8%)^n</span>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="rounded-md border border-indigo-500/20 bg-indigo-500/5 px-3 py-2">
          <p className="text-[10px] uppercase tracking-wide text-indigo-400/80">
            Valor em 3 anos
          </p>
          <p className="text-[10px] text-slate-500">Meta do Imóvel Próprio</p>
          <p className="mt-1 font-mono text-sm font-semibold text-indigo-300">
            {formatBRL(threeYears)}
          </p>
        </div>
        <div className="rounded-md border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
          <p className="text-[10px] uppercase tracking-wide text-emerald-400/80">
            Valor em 5 anos
          </p>
          <p className="text-[10px] text-slate-500">Meta Viagem ao Japão</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-300">
            {formatBRL(fiveYears)}
          </p>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${chartWidth} ${CHART_HEIGHT + 28}`}
        className="mx-auto w-full max-w-xs"
        role="img"
        aria-label="Comparativo de valor atual versus investimento em 3 e 5 anos"
      >
        {bars.map((bar, i) => {
          const barHeight = (bar.value / maxValue) * CHART_HEIGHT
          const x = 20 + i * (BAR_WIDTH + GAP)
          const y = CHART_HEIGHT - barHeight

          return (
            <g key={bar.label}>
              <rect
                x={x}
                y={y}
                width={BAR_WIDTH}
                height={barHeight}
                rx={4}
                fill={bar.color}
                opacity={0.85}
              />
              <text
                x={x + BAR_WIDTH / 2}
                y={CHART_HEIGHT + 14}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="9"
                fontFamily="Inter, sans-serif"
              >
                {bar.label}
              </text>
              <text
                x={x + BAR_WIDTH / 2}
                y={y - 4}
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                {formatBRL(bar.value).replace('R$', '').trim()}
              </text>
            </g>
          )
        })}
        <line
          x1="12"
          y1={CHART_HEIGHT}
          x2={chartWidth - 12}
          y2={CHART_HEIGHT}
          stroke="#334155"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
