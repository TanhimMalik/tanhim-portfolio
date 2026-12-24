import { useId, useState } from 'react'
import { eyebrow } from './ui'

const itemCost = 18

const money = (value: number) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD' }).replace('-', '−')

export function SoldraSale() {
  const id = useId()
  const [price, setPrice] = useState(50)
  // Poshmark's rule: 20%, or a flat $2.95 under $15.
  const flat = price < 15
  const fee = flat ? 2.95 : price * 0.2

  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 pb-1">
        <span className="text-muted">Sold on Poshmark</span>
        <span className="font-semibold tabular-nums">{money(price)}</span>
      </label>
      <input
        id={id}
        type="range"
        min={5}
        max={100}
        value={price}
        aria-valuetext={money(price)}
        onChange={(e) => setPrice(Number(e.target.value))}
        className="h-11 w-full cursor-pointer accent-accent"
      />
      <dl className="border-t border-line">
        <div className="flex justify-between gap-4 border-b border-line py-3">
          <dt className="text-muted">{flat ? 'Flat fee under $15' : 'Platform fee, 20%'}</dt>
          <dd className="tabular-nums">{money(-fee)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-line py-3">
          <dt className="text-muted">Item cost</dt>
          <dd className="tabular-nums">{money(-itemCost)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3 font-display text-2xl font-bold tracking-tight">
          <dt>Profit</dt>
          <dd className="tabular-nums">{money(price - fee - itemCost)}</dd>
        </div>
      </dl>
      <p className={`${eyebrow} text-muted`}>Example sale. Drag the price below $15 to see the fee change.</p>
    </div>
  )
}
