import { navItems, social } from '../data/socialLinks.js'
import Arrow from './Arrow.jsx'
import Stamp from './Stamp.jsx'
const meta = ['Computer Science (Data Science)', 'Web Development', 'Data Analysis', 'India', 'Class of 2028']
export default function Hero() {
  return (
    <section id="home" className="relative overflow-x-clip px-5 pb-20 pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl [container-type:inline-size]">
        <div className="label flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-fg pb-2 text-muted">
          <span>Vol. 01 — Personal Archive</span><span>aadiitrii</span><span>India / 2026</span>
        </div>
        <div className="relative mt-4">
          <h1 className="relative select-none font-display uppercase leading-[0.82] tracking-tight" aria-label="Aaditri Mishra">
            <span aria-hidden="true" className="block whitespace-nowrap text-[clamp(3.5rem,27cqi,19rem)]">Aaditri</span>
            <span aria-hidden="true" className="-mt-[0.02em] block ml-[12%] whitespace-nowrap text-[clamp(3.5rem,27cqi,19rem)] text-transparent [-webkit-text-stroke:2px_var(--fg)]">Mishra</span>
          </h1>
          <Stamp className="absolute -right-1 top-1 hidden rotate-6 sm:inline-flex">Open to internships</Stamp>
        </div>
        <ul className="label absolute right-5 top-28 hidden rotate-90 origin-top-right gap-4 text-muted lg:flex">{meta.map((m) => <li key={m}>{m}</li>)}</ul>
        <div className="relative mt-6 grid gap-8 md:grid-cols-[1.1fr_1fr]">
          <div className="sheet relative -rotate-1 p-6 sm:max-w-md" style={{ '--r': '-1deg' }}>
            <span className="tape -top-3 left-6" aria-hidden="true" />
            <p className="font-serif text-2xl leading-snug">Hi, I'm Aaditri. I build data-driven applications and explore practical, real-world problems through code.</p>
            <ul className="label mt-4 flex flex-wrap gap-x-4 gap-y-1 text-muted md:hidden">{meta.map((m) => <li key={m}>{m}</li>)}</ul>
            <p className="mt-5 flex items-center gap-2 label text-muted sm:hidden"><span className="h-2 w-2 rounded-full bg-red" />Open to internships and opportunities</p>
          </div>
          <div className="relative md:pl-10">
            <p className="font-hand text-3xl text-red sm:text-4xl">Currently learning and building.</p>
            <Arrow className="mt-1 h-12 w-20 -rotate-12" />
            <nav aria-label="Index" className="sheet relative mt-4 max-w-xs rotate-1 p-4" style={{ '--r': '1deg' }}>
              <span className="tape -top-3 right-6 rotate-3" aria-hidden="true" />
              <p className="label mb-2 text-muted">Index</p>
              {navItems.map((n, i) => <a key={n.id} href={`#${n.id}`} className="flex justify-between border-b border-dashed border-fg/30 py-2 font-serif text-lg hover:text-red"><span>{n.label}</span><span className="label self-center text-muted">p.{String(i + 1).padStart(2, '0')}</span></a>)}
              <a href={social.github} target="_blank" rel="noreferrer" className="label mt-3 inline-block text-accent underline underline-offset-4">github ↗</a>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
