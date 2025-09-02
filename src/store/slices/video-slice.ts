import { StateCreator } from 'zustand'
import { VideoSlice, ExtractedData } from '@/types'

export const createVideoSlice: StateCreator<VideoSlice> = (set) => ({
  currentVideo: null,
  isLoading: false,
  error: null,

  setCurrentVideo: (video: ExtractedData | null) => {
    set({ currentVideo: video })
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading })
  },

  setError: (error: string | null) => {
    set({ error })
  },

  clearError: () => {
    set({ error: null })
  },
})