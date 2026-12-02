
import React, { useEffect, useState } from 'react'
import { Moon, Sun, Menu } from 'lucide-react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  // { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <header className="pointer-events-auto flex items-center justify-between px-5 py-3 rounded-full glass-panel shadow-lg w-full max-w-4xl border border-white/20 dark:border-white/10">
        <a href="#" className="font-bold text-lg tracking-tight mr-4">Ashan <span className="text-brand-600 dark:text-brand-400">D.</span></a>
        
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {links.map(l => (
            <a key={l.href} href={l.href} className="px-4 py-2 rounded-full opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-300">
              {l.label}
            </a>
          ))}
        </nav>
        
        <div className="flex items-center gap-2 ml-4">
          <button
            className="p-2.5 rounded-full border border-black/5 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            onClick={() => setDark(d => !d)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
          <button className="md:hidden p-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10" onClick={() => setOpen(o=>!o)} aria-label="Menu">
            <Menu size={20} />
          </button>
        </div>

        {open && (
          <div className="absolute top-[calc(100%+1rem)] left-0 right-0 md:hidden p-4">
            <div className="glass-panel p-4 flex flex-col gap-2 rounded-2xl shadow-xl">
              {links.map(l => (
                <a key={l.href} href={l.href} className="py-2.5 px-4 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 font-medium transition-colors" onClick={()=>setOpen(false)}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  )
}
