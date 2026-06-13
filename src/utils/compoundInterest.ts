const MONTHLY_RATE = 0.008

export function futureValue(principal: number, months: number): number {
  return principal * Math.pow(1 + MONTHLY_RATE, months)
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export interface OpportunityCost {
  current: number
  threeYears: number
  fiveYears: number
}

export function calculateOpportunityCost(price: number): OpportunityCost {
  return {
    current: price,
    threeYears: futureValue(price, 36),
    fiveYears: futureValue(price, 60),
  }
}
