'use client'
import { useState, useEffect } from 'react'

export function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const stored = localStorage.getItem('tafat-theme') as 'dark' | 'light' | null
    const resolved = stored ?? 'dark'
    setTheme(resolved)
    document.documentElement.className = resolved
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.className = next
    localStorage.setItem('tafat-theme', next)
  }

  return { theme, toggle }
}
