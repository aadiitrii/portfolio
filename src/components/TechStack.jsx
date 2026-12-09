import { technologies } from '../data/technologies.js'
export default function TechStack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-5 py-20">
      <p className="label text-muted">04 — Index</p>
      <h2 className="reveal font-display text-[clamp(2.75rem,12vw,7.5rem)] uppercase leading-[.9]">Technical <span className="font-serif normal-case italic text-red">index</span></h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {technologies.map((g, gi) => (
          <div key={g.group} className="reveal sheet relative p-5" style={{ transform: `rotate(${gi % 2 ? .6 : -.6}deg)` }}>
            <h3 className="label mb-4 border-b border-fg pb-2"><span className="text-red">{String(gi + 1).padStart(2, '0')} /</span> {g.group}</h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 font-serif text-xl">{g.items.map((i) => <li key={i} className="before:mr-1.5 before:text-accent before:content-['›']">{i}</li>)}</ul>
          </div>))}
      </div>
      <p className="mt-6 font-hand text-2xl text-muted">a working list, not a rating.</p>
    </section>
  )
}
