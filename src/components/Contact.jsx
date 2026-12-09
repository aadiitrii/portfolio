import { Code2, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { social } from '../data/socialLinks.js'
const btn = 'inline-flex items-center gap-2 border-2 border-fg px-4 py-2.5 label transition-colors'
export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 pb-16 pt-20">
      <p className="label text-muted">06 — Last page</p>
      <h2 className="reveal font-display text-[clamp(2.5rem,12.5vw,11rem)] uppercase leading-[.85]">Let's build <span className="text-red">something.</span></h2>
      <div className="mt-8 grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="max-w-md font-serif text-2xl leading-snug">Have an idea, an opportunity, or something interesting to discuss? Let's connect.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${social.email}`} className={`${btn} bg-fg text-bg hover:bg-red hover:border-red`}><Mail size={15} />{social.email}</a>
            <a href={social.github} target="_blank" rel="noreferrer" className={`${btn} hover:bg-fg hover:text-bg`}><Github size={15} />GitHub</a>
            <a href={social.leetcode} target="_blank" rel="noreferrer" className={`${btn} hover:bg-fg hover:text-bg`}><Code2 size={15} />LeetCode</a>
            <a href={social.linkedin} target="_blank" rel="noreferrer" className={`${btn} hover:bg-fg hover:text-bg`}><Linkedin size={15} />LinkedIn</a>
            <a href={social.instagram} target="_blank" rel="noreferrer" className={`${btn} hover:bg-fg hover:text-bg`}><Instagram size={15} />Instagram</a>
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 240 120" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" className="w-full max-w-xs justify-self-end">
          <path d="M4 100H60V60H110V30H170V70H236" /><circle cx="60" cy="100" r="5" fill="var(--paper)" /><circle cx="110" cy="60" r="5" fill="var(--paper)" /><circle cx="170" cy="30" r="5" fill="var(--paper)" stroke="var(--red)" />
          <path d="M20 112H200" strokeDasharray="3 5" stroke="var(--muted)" /><text x="116" y="22" fill="var(--red)" stroke="none" fontFamily="Caveat,cursive" fontSize="20">you are here</text>
        </svg>
      </div>
    </section>
  )
}
