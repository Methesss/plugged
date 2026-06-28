'use client'
import { Territory, getArtistsByTerritory } from '@/lib/data'
import { usePlayer } from '@/lib/player-context'
import { Radio, MapPin } from 'lucide-react'

type Props = { territories: Territory[]; activeTerritory: string | null; onSelect: (id: string) => void }

export default function Sidebar({ territories, activeTerritory, onSelect }: Props) {
  const { track: activeTrack, isPlaying, territoryLabel } = usePlayer()

  return (
    <aside style={{
      width: 240, minWidth: 240, height: '100%',
      background: 'var(--bg-1)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/logo.svg" alt="Plugged" style={{ width: 26, height: 26, objectFit: 'contain' }} />
          <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--txt)', letterSpacing: '-0.02em' }}>
            plugged
          </span>
        </div>
        <div style={{ fontSize: 10, color: 'var(--txt-3)', marginTop: 6, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          La radio de ton territoire
        </div>
      </div>

      {/* Radio en cours */}
      {activeTrack && (
        <div style={{
          margin: '12px 14px', padding: '10px 12px',
          background: 'var(--green-2)', borderLeft: '2px solid var(--green)',
          borderRadius: '0 6px 6px 0',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5 }}>
            {isPlaying && (
              <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 12 }}>
                {[1,2,3].map(i => (
                  <span key={i} style={{ width: 2, borderRadius: 1, background: 'var(--green)', display: 'block', animation: `eq${i} 0.8s ease-in-out infinite`, animationDelay: `${(i-1)*0.15}s` }} />
                ))}
              </div>
            )}
            <span style={{ fontSize: 9, color: 'var(--green)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              {isPlaying ? `Radio ${territoryLabel}` : 'En pause'}
            </span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--txt)', lineHeight: 1.3 }}>{activeTrack.title}</div>
          <div style={{ fontSize: 11, color: 'var(--txt-2)', marginTop: 2 }}>{activeTrack.artist_name}</div>
        </div>
      )}

      {/* Label */}
      <div style={{ padding: '10px 18px 6px', fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        Territoires
      </div>

      {/* Liste */}
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
        {territories.map(t => {
          const count = getArtistsByTerritory(t.id).length
          const isActive = t.id === activeTerritory
          return (
            <div key={t.id} onClick={() => onSelect(t.id)} style={{
              padding: '11px 18px', cursor: 'pointer',
              background: isActive ? 'rgba(139,111,245,0.08)' : 'transparent',
              borderLeft: `2px solid ${isActive ? 'var(--purple)' : 'transparent'}`,
              borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 10, transition: 'all 0.12s',
            }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'var(--bg-2)' }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: 6, flexShrink: 0,
                background: isActive ? 'rgba(139,111,245,0.15)' : 'var(--bg-2)',
                border: `1px solid ${isActive ? 'var(--purple)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Radio size={13} color={isActive ? 'var(--purple-3)' : 'var(--txt-3)'} strokeWidth={1.5} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: isActive ? 'var(--purple-3)' : 'var(--txt)', letterSpacing: '-0.01em' }}>
                  {t.label}
                </div>
                <div style={{ fontSize: 10, color: 'var(--txt-3)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4, letterSpacing: '0.02em' }}>
                  <MapPin size={9} strokeWidth={1.5} />
                  {count} artiste{count !== 1 ? 's' : ''} · {t.city}
                </div>
              </div>
              {count > 0 && (
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', flexShrink: 0 }} />
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
