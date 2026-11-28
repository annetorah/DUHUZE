import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { siteConfig } from '../../config/site'
import { CallButton } from '../common/CallButton'
import { Logo } from '../common/Logo'

const currentYear = new Date().getFullYear()

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/services', label: 'Services' },
  { to: '/providers', label: 'Providers' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function navClass({ isActive }: { isActive: boolean }): string {
  return `focus-ring rounded-sm px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-brand-50 text-brand-900' : 'text-ink-600 hover:bg-sand-100 hover:text-ink-950'
  }`
}

export function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col bg-sand-50">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-line-200 bg-sand-50/95 backdrop-blur-sm">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <CallButton size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              className="focus-ring rounded-md border border-line-200 bg-white p-2 text-ink-800 lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav aria-label="Mobile navigation" className="border-t border-line-200 bg-white lg:hidden">
            <div className="container-page grid gap-1 py-3">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={navClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <CallButton size="sm" className="mt-2 sm:hidden" />
            </div>
          </nav>
        ) : null}
      </header>

      {location.pathname === '/' ? null : (
        <div className="border-b border-brand-100 bg-brand-50">
          <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2 text-xs text-brand-900">
            <span>{siteConfig.tagline}</span>
            <Link to="/admin" className="font-medium underline underline-offset-2">
              Admin dashboard
            </Link>
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line-200 bg-white">
        <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-6 text-ink-600">
              Agricultural information and service discovery for crop farmers in Rwanda, available by phone.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-ink-950">Explore</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-600">
              <li><Link className="hover:text-brand-800" to="/how-it-works">How it works</Link></li>
              <li><Link className="hover:text-brand-800" to="/services">Services</Link></li>
              <li><Link className="hover:text-brand-800" to="/providers">Provider directory</Link></li>
              <li><Link className="hover:text-brand-800" to="/about">About DUHUZE</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-ink-950">Contact</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-600">
              <li>{siteConfig.location}</li>
              <li><a className="hover:text-brand-800" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li>Farmers do not need an account or internet access.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-ink-950">Project status</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Demonstration frontend. Public phone calls, the AI assistant, and provider verification require backend integration.
            </p>
            <Link to="/admin" className="mt-3 inline-block text-sm font-medium text-brand-800 underline underline-offset-2">
              Open admin dashboard
            </Link>
          </div>
        </div>
        <div className="border-t border-line-200">
          <div className="container-page flex flex-col gap-1 py-4 text-xs text-ink-400 sm:flex-row sm:justify-between">
            <span>© {currentYear} DUHUZE. Crop farming focus.</span>
            <span>Connecting Farmers to Knowledge and Opportunities</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
