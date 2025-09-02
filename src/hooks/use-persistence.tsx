'use client'

import { useEffect } from 'react'
import { useAppStore } from '@/store'

const STORAGE_KEY = 'youtube-thumbnail-extractor-storage'

export function usePersistence() {
  useEffect(() => {
    // Load from localStorage on client side
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          const data = JSON.parse(stored)
          
          // Restore history
          if (data.history && Array.isArray(data.history)) {
            const { addToHistory } = useAppStore.getState()
            data.history.forEach((item: any) => {
              // Convert date strings back to Date objects
              const restoredItem = {
                ...item,
                extractedAt: new Date(item.extractedAt)
              }
              addToHistory(restoredItem)
            })
          }
          
          // Restore theme
          if (data.theme) {
            useAppStore.getState().setTheme(data.theme)
          }
        }
      } catch (error) {
        console.warn('Failed to load from localStorage:', error)
      }
    }
  }, [])

  // Save to localStorage when store changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const unsubscribe = useAppStore.subscribe((state) => {
        try {
          const dataToSave = {
            history: state.history,
            theme: state.theme
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave))
        } catch (error) {
          console.warn('Failed to save to localStorage:', error)
        }
      })

      return unsubscribe
    }
  }, [])
}