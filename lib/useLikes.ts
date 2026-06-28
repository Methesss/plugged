import { useState, useEffect } from 'react'

export function useLikes() {
  const [liked, setLiked] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('plugged_liked_shows')
    if (saved) setLiked(JSON.parse(saved))
  }, [])

  const toggle = (id: string) => {
    setLiked(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      localStorage.setItem('plugged_liked_shows', JSON.stringify(next))
      return next
    })
  }

  const isLiked = (id: string) => liked.includes(id)

  return { liked, toggle, isLiked }
}
