export const GENRE_COLORS: Record<string, string> = {
  // Rap / Hip-hop
  'rap': '#8B6FF5',
  'hip-hop': '#8B6FF5',
  'hip hop': '#8B6FF5',

  // Électro / Techno
  'électro': '#00F5D4',
  'electro': '#00F5D4',
  'techno': '#00F5D4',
  'electronic': '#00F5D4',

  // Rock / Metal
  'rock': '#FF2D55',
  'metal': '#FF2D55',
  'punk': '#FF2D55',

  // Jazz
  'jazz': '#FFD60A',

  // R&B / Soul
  'r&b': '#FF6B35',
  'rnb': '#FF6B35',
  'soul': '#FF6B35',

  // Folk
  'folk': '#5BAD6F',
}

export const DEFAULT_COLOR = '#3A3F55'

export function getGenreColor(genre: string | null): string {
  if (!genre) return DEFAULT_COLOR
  const key = genre.toLowerCase().trim()
  return GENRE_COLORS[key] ?? DEFAULT_COLOR
}

// Calcule la couleur dominante d'un territoire
// en fonction des genres de ses artistes
export function getTerritoryColor(genres: (string | null)[]): { color: string; opacity: number } {
  if (!genres.length) return { color: DEFAULT_COLOR, opacity: 0.08 }

  // Compte les occurrences de chaque couleur
  const colorCount: Record<string, number> = {}
  genres.forEach(g => {
    const color = getGenreColor(g)
    colorCount[color] = (colorCount[color] || 0) + 1
  })

  // Couleur dominante
  const dominant = Object.entries(colorCount).sort((a, b) => b[1] - a[1])[0][0]

  // Opacité selon le nombre d'artistes (min 0.1, max 0.4)
  const opacity = Math.min(0.1 + genres.length * 0.06, 0.4)

  return { color: dominant, opacity }
}
