import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { nav, site } from '../data/portfolioData.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState('')
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark',
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const onSystemTheme = (event) => {
      if (!localStorage.getItem('portfolio-theme')) {
        const next = event.matches ? 'light' : 'dark'
        setTheme(next)
        document.documentElement.dataset.theme = next
        document.documentElement.style.colorScheme = next
      }
    }
    media.addEventListener?.('change', onSystemTheme)
    return () => media.removeEventListener?.('change', onSystemTheme)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    document.documentElement.style.colorScheme = next
    localStorage.setItem('portfolio-theme', next)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id)
        })
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#top" className="flex items-center gap-3" onClick={close}>
          <span className="grid h-9 w-9 place-items-center border border-white/15 font-serif text-lg italic text-paper">
            M
          </span>
          <span className="hidden text-sm tracking-wide text-paper sm:inline">{site.name}</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const id = item.href.slice(1)
            const active = current === id
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? 'location' : undefined}
                className={`text-[13px] transition-colors ${active ? 'text-paper' : 'text-mute hover:text-paper'}`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-paper transition-colors hover:border-accent/60 hover:text-accent"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href={site.secondaryHref}
            className="hidden rounded-full border border-white/15 px-4 py-2 text-[13px] text-paper transition-colors hover:border-white/40 sm:inline-flex"
          >
            {site.secondaryCta}
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-white/15 text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-x-0 bottom-0 top-16 z-[45] bg-ink px-6 py-8 md:top-20 lg:hidden"
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                style={{ animationDelay: `${index * 50}ms` }}
                className="rise border-b border-white/10 py-4 text-4xl tracking-[-0.04em] text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
