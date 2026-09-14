'use client'
import { getGenreColor } from '@/lib/genreColors'

const GENRES = ['Rap', 'Électro', 'Rock', 'Jazz', 'R&B', 'Folk']

type Props = {
  selected: string[]
  onToggle: (genre: string) => void
  right: number
}

export default function FilterBar({ selected, onToggle, right }: Props) {
  return (
    <div style={{
      position: 'absolute', top: 14, left: 14, right,
      transition: 'right 0.25s ease',
      display: 'flex', gap: 6, flexWrap: 'wrap', zIndex: 25,
    }}>
      {GENRES.map(g => {
        const active = selected.includes(g)
        const color = getGenreColor(g)
        return (
          <button key={g} onClick={() => onToggle(g)} style={{
            padding: '7px 12px',
            background: active ? color : 'rgba(8,10,15,0.9)',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${active ? color : 'var(--border)'}`,
            color: active ? '#0A090D' : '#fff',
            fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700,
            letterSpacing: '0.06em', textTransform: 'uppercase',
            cursor: 'pointer', transition: 'all 0.15s',
          }}>
            {g}
          </button>
        )
      })}
    </div>
  )
}
