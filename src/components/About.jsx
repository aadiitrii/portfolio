import Arrow from './Arrow.jsx'
const info = [['Location', 'Kanpur, India'], ['Education', 'B.Tech CSE (Data Science)'], ['Graduation', '2028'], ['Focus', 'Data-Driven Applications']]
const skills = ['Python', 'C', 'SQL', 'NumPy', 'Pandas', 'JavaScript', 'React', 'Node.js']
export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-12 md:grid-cols-[1fr_1.25fr]">
        <div className="reveal relative mx-auto w-full max-w-sm md:mx-0">
          <div className="sheet relative -rotate-2 p-5" style={{ '--r': '-2deg' }}>
            <span className="tape -top-3 left-1/2 -translate-x-1/2" aria-hidden="true" />
            <div className="flex aspect-[4/5] flex-col justify-between border border-fg/40 p-4" style={{ backgroundImage: 'radial-gradient(var(--line) 1px,transparent 1px)', backgroundSize: '12px 12px' }}>
              <span className="label text-muted">Fig. 01 — Identity</span>
              <p className="font-display text-[7rem] uppercase leading-[.8] sm:text-[8rem]">A<span className="text-red">.</span>M</p>
              <div className="label flex justify-between text-muted"><span>@aadiitrii</span><span>2028</span></div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-2 rotate-6 border-2 border-red px-3 py-1 label text-red">Est. coding</div>
          <p className="mt-10 font-hand text-2xl text-accent">no photo needed — the work speaks</p>
          <svg aria-hidden="true" viewBox="0 0 100 60" className="mt-2 h-10 w-16 -rotate-6 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6c20 2 50 30 88 40" /><path d="M78 40l16 6-4-17" /></svg>
        </div>
        <div className="reveal">
          <p className="label text-muted">02 — Journal</p>
          <h2 className="font-display text-6xl uppercase leading-[.9] sm:text-8xl">About <span className="font-serif normal-case italic text-red">me</span></h2>
          <p className="mt-6 font-serif text-2xl leading-snug">I'm a B.Tech Computer Science (Data Science) student with foundational skills in Python, SQL, data analysis, and web development.</p>
          <p className="mt-4 leading-relaxed text-muted">I'm interested in building data-driven applications, solving practical problems, and applying analytical thinking to real-world challenges.</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-fg pt-4 text-sm">{info.map(([k, v]) => <div key={k}><dt className="label text-muted">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>)}</dl>
          <div className="mt-8"><p className="label mb-2 flex items-center gap-2 text-muted">Skills index <Arrow className="h-6 w-10" color="var(--muted)" /></p>
            <ul className="flex flex-wrap gap-2">{skills.map((s, i) => <li key={s} style={{ transform: `rotate(${(i % 3 - 1) * 1.2}deg)` }} className="sheet border border-fg/30 px-2.5 py-1 label">{s}</li>)}</ul></div>
        </div>
      </div>
    </section>
  )
}
