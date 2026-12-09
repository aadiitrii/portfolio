// Conceptual architecture sketch (not a screenshot). nodes: string[]; loop: draw feedback line.
export default function Diagram({ nodes, loop = false, tone = 'var(--accent)' }) {
  const w = 150, gap = 36, h = 56, x0 = 12, y = loop ? 38 : 24
  const W = x0 * 2 + nodes.length * w + (nodes.length - 1) * gap
  return (
    <svg viewBox={`0 0 ${W} ${loop ? 130 : 104}`} role="img" aria-label={`Architecture sketch: ${nodes.join(' to ')}`} className="w-full" fill="none" stroke="var(--fg)" strokeWidth="1.5" strokeLinecap="round">
      {nodes.map((n, i) => {
        const x = x0 + i * (w + gap)
        return <g key={n}>
          <rect x={x} y={y} width={w} height={h} rx="3" fill="var(--paper)" strokeDasharray={i % 2 ? '0' : '5 3'} />
          <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fill="var(--fg)" stroke="none" fontFamily="JetBrains Mono,monospace" fontSize="13">{n}</text>
          {i < nodes.length - 1 && <path d={`M${x + w + 4} ${y + h / 2}H${x + w + gap - 6}m-6-5 6 5-6 5`} stroke={tone} />}
        </g>
      })}
      {loop && <path d={`M${W - x0 - w / 2} ${y + h + 4}V${y + h + 28}H${x0 + w / 2 + gap}V${y + h + 4}m-5 6 5-6 5 6`} stroke="var(--red)" strokeDasharray="4 3" />}
    </svg>
  )
}
