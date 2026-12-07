import { footerNav, site } from '../data/portfolioData.js'
import Shell from './Shell.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <Shell className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-3xl italic text-paper">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute">
            Frontend Developer and Software Developer with integration development experience in MuleSoft and SAP BTP.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
          {footerNav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-mute transition-colors hover:text-paper">
              {item.label}
            </a>
          ))}
        </nav>
      </Shell>
      <Shell className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <a href="#top" className="transition-colors hover:text-paper">
          Back to top
        </a>
      </Shell>
    </footer>
  )
}
