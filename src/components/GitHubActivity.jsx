import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { social } from '../data/socialLinks.js'
const levels = ['bg-fg/10', 'bg-accent/30', 'bg-accent/55', 'bg-accent/80', 'bg-accent']
export default function GitHubActivity() {
  const [state, setState] = useState({ status: 'loading' })
  useEffect(() => {
    const ctrl = new AbortController()
    fetch('https://github-contributions-api.jogruber.de/v1/aadiitrii?y=last', { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then((d) => {
        if (!Array.isArray(d.contributions)) throw new Error('bad data')
        const total = Object.values(d.total || {}).reduce((a, b) => a + b, 0)
        setState({ status: 'ok', days: d.contributions, total })
      })
      .catch((e) => e.name !== 'AbortError' && setState({ status: 'error' }))
    return () => ctrl.abort()
  }, [])
  const weeks = []
  if (state.days) for (let i = 0; i < state.days.length; i += 7) weeks.push(state.days.slice(i, i + 7))
  return (
    <section id="activity" className="mx-auto max-w-6xl px-5 py-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-3">
        <div><p className="label text-muted">05 — Log</p><h2 className="font-display text-5xl uppercase leading-none sm:text-7xl">Activity <span className="font-serif normal-case italic text-accent">archive</span></h2></div>
        <a href={social.github} target="_blank" rel="noreferrer" className="label inline-flex items-center gap-1 underline underline-offset-4 hover:text-red">@aadiitrii <ArrowUpRight size={14} /></a>
      </div>
      <div className="reveal sheet relative mt-8 -rotate-[.4deg] p-5" style={{ backgroundImage: "linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px)", backgroundSize: "16px 16px" }}>
        {state.status === 'loading' && <p className="text-sm text-muted">Loading contributions…</p>}
        {state.status === 'error' && <p className="text-sm text-muted">Contribution data is unavailable right now. <a className="underline" href={social.github} target="_blank" rel="noreferrer">View it on GitHub</a>.</p>}
        {state.status === 'ok' && (<>
          <div className="overflow-x-auto pb-2"><div className="flex w-max gap-[3px]" role="img" aria-label={`${state.total} contributions in the last year`}>
            {weeks.map((w, i) => <div key={i} className="flex flex-col gap-[3px]">{w.map((d) => <div key={d.date} title={`${d.count} on ${d.date}`} className={`h-[11px] w-[11px] rounded-[2px] ${levels[d.level] || levels[0]}`} />)}</div>)}
          </div></div>
          <p className="mt-3 text-xs text-muted">{state.total} contributions in the last year</p>
        </>)}
      </div>
    </section>
  )
}
