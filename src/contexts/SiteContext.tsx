'use client'
import { createContext, useContext } from 'react'
import type { Content } from '@/lib/content'

interface SiteContextValue {
  lang: 'FR' | 'EN'
  content: Content
  theme: 'dark' | 'light'
  toggleLang: () => void
  toggleTheme: () => void
}

export const SiteContext = createContext<SiteContextValue | null>(null)

export function useSiteContext() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSiteContext must be used within ClientShell')
  return ctx
}
