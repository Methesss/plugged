'use client'
import { Territory } from '@/lib/data'
import { DEPARTMENTS } from '@/lib/departments'
import { realCountForGenres } from '@/lib/territoryIntensity'
import { Radio } from 'lucide-react'

type Props = {
  code: string
  x: number
  y: number
  selectedGenres?: string[]
}

export default function TerritoryTooltip({ code, x, y, selectedGenres = [] }: Props) {
  const dept = DEPARTMENTS.find(d => d.code === code)
  if (!dept) return null
  const count = realCountForGenres(code, selectedGenres)

  return (
    <div style={{
      position: 'fixed',
      left: x + 40,
      top: y - 60,
      pointerEvents: 'none',
      zIndex: 50,
      animation: 'fadeUp 0.15s ease',
    }}>
      <div style={{
        background: 'var(--bg-1)',
        border: '2px solid var(--txt)',
        padding: '10px 14px',
        minWidth: 160,
      }}>
        <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>
          // {dept.region}
        </div>
        <div style={{ fontSize: 20, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.04em', lineHeight: 1 }}>
          {dept.name.toUpperCase()}
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--txt-2)' }}>
          <Radio size={10} strokeWidth={2} />
          {count} artiste{count !== 1 ? 's' : ''}
        </div>
        <div style={{ marginTop: 6, fontSize: 9, color: 'var(--txt-3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>
          CLIQUER POUR ÉCOUTER →
        </div>
      </div>
    </div>
  )
}
