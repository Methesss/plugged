'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Map, Calendar, User, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { href: '/', icon: Map, label: 'Carte' },
  { href: '/agenda', icon: Calendar, label: 'Agenda' },
  { href: '/profil', icon: User, label: 'Profil' },
  { href: '/reglages', icon: Settings, label: 'Réglages' },
]

export default function NavBar() {
  const path = usePathname()

  return (
    <>
      {/* DESKTOP — sidebar gauche */}
      <nav style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        width: 100, minWidth: 100, height: '100%',
        background: 'var(--bg-1)', borderRight: '1px solid var(--border)',
        padding: '20px 0', gap: 8, zIndex: 50,
      }} className="desktop-nav">
        {/* Logo */}
        <Link href="/" style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src="/logo.svg" alt="Plugged" style={{ width: 44, height: 44, objectFit: 'contain' }} />
        </Link>

        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = path === href
          return (
            <Link key={href} href={href} title={label} style={{
              width: 54, height: 54, borderRadius: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: active ? 'var(--purple-2)' : 'transparent',
              border: `1px solid ${active ? 'var(--purple)' : 'transparent'}`,
              color: active ? 'var(--purple-3)' : 'var(--txt-3)',
              textDecoration: 'none', transition: 'all 0.15s',
            }}>
              <Icon size={22} strokeWidth={active ? 2 : 1.5} />
            </Link>
          )
        })}
      </nav>

      {/* MOBILE — barre en bas */}
      <nav style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: 'var(--nav-h)', background: 'rgba(8,10,15,0.95)',
        backdropFilter: 'blur(20px)', borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-around',
        zIndex: 50, paddingBottom: 'env(safe-area-inset-bottom)',
      }} className="mobile-nav">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = path === href
          return (
            <Link key={href} href={href} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              textDecoration: 'none', padding: '6px 16px',
              color: active ? 'var(--purple-3)' : 'var(--txt-3)',
            }}>
              <Icon size={22} strokeWidth={active ? 2 : 1.5} />
              <span style={{ fontSize: 9, fontWeight: active ? 600 : 400, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                {label}
              </span>
            </Link>
          )
        })}
      </nav>

      <style>{`
        @media (min-width: 768px) {
          .mobile-nav { display: none !important; }
          .desktop-nav { display: flex !important; }
        }
        @media (max-width: 767px) {
          .mobile-nav { display: flex !important; }
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </>
  )
}
