import { StateCreator } from 'zustand'
import { DownloadSlice, DownloadProgress } from '@/types'

export const createDownloadSlice: StateCreator<DownloadSlice> = (set) => ({
  downloadProgress: {},

  setDownloadProgress: (url: string, progress: number) => {
    set((state) => ({
      downloadProgress: {
        ...state.downloadProgress,
        [url]: {
          ...state.downloadProgress[url],
          progress,
          downloading: true,
        },
      },
    }))
  },

  setDownloading: (url: string, downloading: boolean) => {
    set((state) => ({
      downloadProgress: {
        ...state.downloadProgress,
        [url]: {
          ...state.downloadProgress[url],
          downloading,
          progress: downloading ? state.downloadProgress[url]?.progress || 0 : 100,
        },
      },
    }))
  },

  setDownloadError: (url: string, error: string) => {
    set((state) => ({
      downloadProgress: {
        ...state.downloadProgress,
        [url]: {
          ...state.downloadProgress[url],
          downloading: false,
          error,
        },
      },
    }))
  },

  clearDownloadState: (url: string) => {
    set((state) => {
      const newProgress = { ...state.downloadProgress }
      delete newProgress[url]
      return { downloadProgress: newProgress }
    })
  },
})