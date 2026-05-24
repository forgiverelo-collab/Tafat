'use client'
import { useState } from 'react'
import { contentFR, contentEN, Content } from '@/lib/content'

export function useLanguage() {
  const [lang, setLang] = useState<'FR' | 'EN'>('FR')
  const content: Content = lang === 'FR' ? contentFR : contentEN
  const toggle = () => setLang(l => l === 'FR' ? 'EN' : 'FR')
  return { lang, content, toggle }
}
