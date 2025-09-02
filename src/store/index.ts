import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { VideoSlice, HistorySlice, DownloadSlice, ThemeSlice } from '@/types'
import { createVideoSlice } from './slices/video-slice'
import { createHistorySlice } from './slices/history-slice'
import { createDownloadSlice } from './slices/download-slice'
import { createThemeSlice } from './slices/theme-slice'

type AppStore = VideoSlice & HistorySlice & DownloadSlice & ThemeSlice

export const useAppStore = create<AppStore>()(
  devtools(
    (...a) => ({
      ...createVideoSlice(...a),
      ...createHistorySlice(...a),
      ...createDownloadSlice(...a),
      ...createThemeSlice(...a),
    }),
    {
      name: 'youtube-thumbnail-extractor',
    }
  )
)

// Individual selectors for better performance and to avoid object recreation
export const useCurrentVideo = () => useAppStore((state) => state.currentVideo)
export const useIsLoading = () => useAppStore((state) => state.isLoading)
export const useError = () => useAppStore((state) => state.error)

export const useSetCurrentVideo = () => useAppStore((state) => state.setCurrentVideo)
export const useSetLoading = () => useAppStore((state) => state.setLoading)
export const useSetError = () => useAppStore((state) => state.setError)
export const useClearError = () => useAppStore((state) => state.clearError)

export const useHistory = () => useAppStore((state) => state.history)
export const useAddToHistory = () => useAppStore((state) => state.addToHistory)
export const useRemoveFromHistory = () => useAppStore((state) => state.removeFromHistory)
export const useClearHistory = () => useAppStore((state) => state.clearHistory)

export const useDownloadProgress = () => useAppStore((state) => state.downloadProgress)
export const useSetDownloadProgress = () => useAppStore((state) => state.setDownloadProgress)
export const useSetDownloading = () => useAppStore((state) => state.setDownloading)
export const useSetDownloadError = () => useAppStore((state) => state.setDownloadError)
export const useClearDownloadState = () => useAppStore((state) => state.clearDownloadState)

export const useTheme = () => useAppStore((state) => state.theme)
export const useSetTheme = () => useAppStore((state) => state.setTheme)