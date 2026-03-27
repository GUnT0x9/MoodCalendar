import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { LanguageProvider } from '@/components/providers/LanguageProvider'
import { AuthProvider } from '@/components/providers/AuthProvider'
import { ScrollToTop } from '@/components/ui/ScrollToTop'
import { FloatingActionButton } from '@/components/ui/FloatingActionButton'
import { ShortcutsHelp } from '@/components/ui/ShortcutsHelp'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'MoodCalendar - Your Emotional Journey',
  description: 'Track your feelings, understand your patterns, and live with intention. A premium emotional calendar and diary web app.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider>
            <AuthProvider>
              <ErrorBoundary>
                {children}
                <ScrollToTop />
                <FloatingActionButton />
                <ShortcutsHelp />
              </ErrorBoundary>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
