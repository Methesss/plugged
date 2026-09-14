'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/', label: 'CARTE' },
  { href: '/agenda', label: 'AGENDA' },
  { href: '/profil', label: 'PROFIL' },
  { href: '/reglages', label: 'RÉGL.' },
]

export default function NavBar() {
  const path = usePathname()

  return (
    <>
      {/* DESKTOP — colonne gauche brutaliste */}
      <nav className="desktop-nav" style={{
        display: 'flex', flexDirection: 'column',
        width: 80, minWidth: 80, height: '100%',
        background: 'var(--bg-1)',
        borderRight: '2px solid var(--txt)',
        padding: '0',
      }}>
        {/* Logo */}
        <Link href="/" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: 80, borderBottom: '2px solid var(--txt)',
          textDecoration: 'none',
        }}>
          <img src="/logo.svg" alt="Plugged" style={{ width: 36, height: 36, objectFit: 'contain', filter: 'invert(1) brightness(0)' }} />
        </Link>

        {/* Nav items — labels verticaux */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {NAV_ITEMS.map(({ href, label }) => {
            const active = path === href
            return (
              <Link key={href} href={href} style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border)',
                background: active ? 'var(--txt)' : 'transparent',
                transition: 'background 0.1s',
              }}>
                <span style={{
                  fontSize: 9,
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: active ? 'var(--bg)' : 'var(--txt-3)',
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  transform: 'rotate(180deg)',
                  textTransform: 'uppercase',
                }}>
                  {label}
                </span>
              </Link>
            )
          })}
        </div>

        {/* Version en bas */}
        <div style={{
          height: 40, borderTop: '2px solid var(--txt)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 8, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.1em' }}>V.01</span>
        </div>
      </nav>

      {/* MOBILE — barre en bas */}
      <nav className="mobile-nav" style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: 'var(--nav-h)',
        background: 'var(--bg-1)',
        borderTop: '2px solid var(--txt)',
        display: 'flex', alignItems: 'stretch',
        zIndex: 50,
      }}>
        {NAV_ITEMS.map(({ href, label }, i) => {
          const active = path === href
          return (
            <Link key={href} href={href} style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              textDecoration: 'none',
              background: active ? 'var(--txt)' : 'transparent',
              borderRight: i < NAV_ITEMS.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <span style={{
                fontSize: 9, fontFamily: 'var(--font-mono)', fontWeight: 700,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                color: active ? 'var(--bg)' : 'var(--txt-3)',
              }}>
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
