'use client'
import { useTheme } from '@/hooks/useTheme'
import { useLanguage } from '@/hooks/useLanguage'
import { SiteContext } from '@/contexts/SiteContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/Footer'

export function ClientShell({ children }: { children: React.ReactNode }) {
  const { theme, toggle: toggleTheme } = useTheme()
  const { lang, content, toggle: toggleLang } = useLanguage()

  return (
    <SiteContext.Provider value={{ lang, content, theme, toggleLang, toggleTheme }}>
      <Navbar
        content={content}
        lang={lang}
        onLangToggle={toggleLang}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      <main style={{ animation: 'pageFade 0.3s ease', minHeight: '100vh' }}>
        {children}
      </main>
      <Footer content={content} />
    </SiteContext.Provider>
  )
}
