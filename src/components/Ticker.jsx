import { ticker } from '../data/socialLinks.js'
export default function Ticker() {
  const items = [...ticker, ...ticker]
  return (
    <div className="-rotate-1 overflow-hidden border-y-2 border-fg bg-fg py-2 text-bg" aria-label="Status updates">
      <div className="flex w-max animate-ticker gap-8 whitespace-nowrap label">
        {items.map((t, i) => <span key={i} aria-hidden={i >= ticker.length} className="flex items-center gap-8">{t}<span className="text-red">✱</span></span>)}
      </div>
    </div>
  )
}
