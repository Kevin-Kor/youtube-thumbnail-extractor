export interface VideoInfo {
  id: string
  title?: string
  channel?: string
  views?: string
  duration?: string
  publishedAt?: string
}

export interface ThumbnailInfo {
  quality: ThumbnailQuality
  url: string
  width: number
  height: number
  exists?: boolean
}

export type ThumbnailQuality = 'maxresdefault' | 'sddefault' | 'hqdefault' | 'mqdefault' | 'default'

export interface ExtractedData {
  videoInfo: VideoInfo
  thumbnails: ThumbnailInfo[]
  extractedAt: Date
}

export interface HistoryItem {
  id: string
  videoInfo: VideoInfo
  thumbnails: ThumbnailInfo[]
  extractedAt: Date
}

export interface DownloadProgress {
  [key: string]: {
    downloading: boolean
    progress: number
    error?: string
  }
}

// Zustand store slices
export interface VideoSlice {
  currentVideo: ExtractedData | null
  isLoading: boolean
  error: string | null
  setCurrentVideo: (video: ExtractedData | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

export interface HistorySlice {
  history: HistoryItem[]
  addToHistory: (item: ExtractedData) => void
  removeFromHistory: (id: string) => void
  clearHistory: () => void
}

export interface DownloadSlice {
  downloadProgress: DownloadProgress
  setDownloadProgress: (url: string, progress: number) => void
  setDownloading: (url: string, downloading: boolean) => void
  setDownloadError: (url: string, error: string) => void
  clearDownloadState: (url: string) => void
}

export interface ThemeSlice {
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void
}