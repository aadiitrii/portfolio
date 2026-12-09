import { ArrowUp, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { social } from '../data/socialLinks.js'
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-fg bg-[#dce8f0] text-[#1a2a35] dark:bg-[#17222a] dark:text-[#dce8f0]">
      <svg aria-hidden="true" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full opacity-90">
        <rect width="1200" height="420" fill="currentColor" className="text-[#cfe1ec] dark:text-[#192530]" />
        <path d="M0 70q60-22 130-6t140 2 150-14 160 8 150-10 160 12 150-8 160 10V0H0Z" className="fill-[#f3ece0] dark:fill-[#2a251d]" opacity="0.9" />
        <path d="M0 150q50 10 110 2t130-14 140 10 150-6 140 12 150-10 150 8 230-6v260H0Z" className="fill-[#9fc9a6] dark:fill-[#2f4a37]" />
        <path d="M0 210q60 12 130 2t150-16 160 12 160-8 160 14 170-10 170 10v180H0Z" className="fill-[#7fae87] dark:fill-[#23392b]" />
        <g className="fill-[#5c8f67] dark:fill-[#1b2c20]" opacity="0.9">
          <path d="M120 212c-10-26 10-44 30-44s40 18 30 44c14-4 24 6 20 18-14 6-96 6-110 0-4-12 6-22 20-18Z" />
          <path d="M980 206c-8-22 8-38 26-38s34 16 26 38c12-4 20 5 17 15-12 5-82 5-94 0-3-10 5-19 17-15Z" />
          <path d="M700 222c-6-16 6-28 19-28s25 12 19 28c9-3 15 4 13 11-9 4-61 4-70 0-2-7 4-14 13-11Z" />
        </g>
        <circle cx="1040" cy="60" r="34" className="fill-[#f3ece0] dark:fill-[#3a3222]" opacity="0.85" />
      </svg>
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-12 sm:pt-16">
        <div className="flex flex-wrap items-start justify-between gap-6 label">
          <div>
            <p className="font-display text-2xl uppercase leading-none sm:text-3xl">Aaditri Mishra</p>
            <p className="mt-1 text-[11px] opacity-70">Computer Science (Data Science) / Personal Portfolio</p>
          </div>
          <div className="flex gap-4 text-[11px]">
            <a href={social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><Github size={14} />GitHub</a>
            <a href={social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><Linkedin size={14} />LinkedIn</a>
            <a href={social.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><Instagram size={14} />Instagram</a>
            <a href={`mailto:${social.email}`} className="inline-flex items-center gap-1.5 hover:underline"><Mail size={14} />Email</a>
          </div>
        </div>
        <p className="mt-14 text-center font-serif italic opacity-80 sm:mt-20">Thanks for visiting.</p>
        <h2 className="mt-2 text-center font-display text-[clamp(2.2rem,9vw,6rem)] uppercase leading-[.9]">See you on<br className="sm:hidden" /> the next build.</h2>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-current/20 pt-5 label text-[11px] opacity-70">
          <p>© {new Date().getFullYear()} Aaditri Mishra. Designed &amp; built with React.</p>
          <a href="#home" className="inline-flex items-center gap-1 py-1 hover:opacity-100 hover:underline">Back to top <ArrowUp size={13} /></a>
        </div>
      </div>
    </footer>
  )
}
