import { ARTISTS } from './data'
import { DEPARTMENTS } from './departments'

const DEPT_COUNTS: Record<string, number> = {}
DEPARTMENTS.forEach(d => { DEPT_COUNTS[d.code] = d.count })

const DEPT_GENRE_COUNTS: Record<string, Record<string, number>> = {}
ARTISTS.forEach(a => {
  if (!a.territory_id.startsWith('dept-')) return
  const code = a.territory_id.replace('dept-', '')
  if (!DEPT_GENRE_COUNTS[code]) DEPT_GENRE_COUNTS[code] = {}
  DEPT_GENRE_COUNTS[code][a.genre] = (DEPT_GENRE_COUNTS[code][a.genre] || 0) + 1
})

// Combine le total "de base" (calibré pour la démo) avec la répartition réelle par genre :
// sans filtre → total de base inchangé. Avec filtre → total de base pondéré par la part
// que représentent les genres sélectionnés parmi les artistes générés du département.
export function countForGenres(code: string, genres: string[]): number {
  const baseCount = DEPT_COUNTS[code] || 0
  if (!genres.length) return baseCount

  const byGenre = DEPT_GENRE_COUNTS[code]
  if (!byGenre) return 0

  const total = Object.values(byGenre).reduce((s, n) => s + n, 0)
  if (total === 0) return 0

  const selected = genres.reduce((sum, g) => sum + (byGenre[g] || 0), 0)
  const ratio = selected / total
  return baseCount * ratio
}

// Compte réel et exact des artistes générés (celui qui alimente vraiment la radio),
// sans pondération ni estimation — pour tout affichage qui doit correspondre
// exactement au contenu jouable (tooltip, stats du panneau territoire).
export function realCountForGenres(code: string, genres: string[]): number {
  const byGenre = DEPT_GENRE_COUNTS[code]
  if (!byGenre) return 0
  if (!genres.length) {
    return Object.values(byGenre).reduce((s, n) => s + n, 0)
  }
  return genres.reduce((sum, g) => sum + (byGenre[g] || 0), 0)
}

export { DEPT_COUNTS, DEPT_GENRE_COUNTS }
