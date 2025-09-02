import { StateCreator } from 'zustand'
import { ThemeSlice } from '@/types'

export const createThemeSlice: StateCreator<ThemeSlice> = (set) => ({
  theme: 'system',

  setTheme: (theme: 'light' | 'dark' | 'system') => {
    set({ theme })
    
    // Apply theme to document
    if (typeof window !== 'undefined') {
      const root = window.document.documentElement
      root.classList.remove('light', 'dark')
      
      if (theme === 'system') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        root.classList.add(systemTheme)
      } else {
        root.classList.add(theme)
      }
    }
  },
})