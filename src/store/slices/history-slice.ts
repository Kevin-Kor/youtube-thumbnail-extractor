import { StateCreator } from 'zustand'
import { HistorySlice, HistoryItem, ExtractedData } from '@/types'

export const createHistorySlice: StateCreator<HistorySlice> = (set, get) => ({
  history: [],

  addToHistory: (item: ExtractedData) => {
    const historyItem: HistoryItem = {
      id: `${item.videoInfo.id}-${Date.now()}`,
      ...item,
    }

    set((state) => {
      // Remove existing item with same video ID to avoid duplicates
      const filteredHistory = state.history.filter(
        (h) => h.videoInfo.id !== item.videoInfo.id
      )
      
      // Add new item at the beginning, limit to 50 items
      return {
        history: [historyItem, ...filteredHistory].slice(0, 50)
      }
    })
  },

  removeFromHistory: (id: string) => {
    set((state) => ({
      history: state.history.filter((item) => item.id !== id)
    }))
  },

  clearHistory: () => {
    set({ history: [] })
  },
})