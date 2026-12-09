import { useState } from 'react'
import { Code2, Github, Instagram, Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle.jsx'
import { navItems, social } from '../data/socialLinks.js'
export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const link = (n, i) => (
    <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} aria-current={active === n.id ? 'true' : undefined}
      className={`label py-2 transition-colors ${active === n.id ? 'text-red underline decoration-2 underline-offset-8' : 'text-muted hover:text-fg'}`}>
      <span className="mr-1.5 opacity-60">{String(i).padStart(2, '0')}</span>{n.label}</a>)
  return (
    <header className="sticky top-0 z-50 border-b border-fg/20 bg-bg/90 backdrop-blur-sm">
      <nav aria-label="Primary" className="mx-auto flex h-12 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-serif text-xl italic">Aaditri Mishra</a>
        <div className="hidden items-center gap-6 md:flex">{navItems.map(link)}</div>
        <div className="flex items-center">
          <a href={social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hidden p-2.5 text-muted hover:text-fg sm:block"><Github size={17} /></a>
          <a href={social.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="hidden p-2.5 text-muted hover:text-fg sm:block"><Code2 size={17} /></a>
          <a href={social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hidden p-2.5 text-muted hover:text-fg sm:block"><Instagram size={17} /></a>
          <ThemeToggle />
          <button className="p-2.5 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
      {open && <div className="flex flex-col border-t border-fg/20 bg-bg px-5 py-2 md:hidden">{navItems.map(link)}</div>}
    </header>
  )
}
