'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useCurrentVideo, useIsLoading, useError, useSetCurrentVideo, useSetLoading, useSetError, useClearError, useAddToHistory } from '@/store'
import { parseYouTubeUrl, extractThumbnails } from '@/utils/youtube'
import { ExtractedData } from '@/types'
import { Download, Loader2, Youtube } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { History } from '@/components/history'
export default function Home() {
  const [url, setUrl] = useState('')
  const currentVideo = useCurrentVideo()
  const isLoading = useIsLoading()
  const error = useError()
  const setCurrentVideo = useSetCurrentVideo()
  const setLoading = useSetLoading()
  const setError = useSetError()
  const clearError = useClearError()
  const addToHistory = useAddToHistory()

  const handleExtract = async () => {
    if (!url.trim()) return
    
    clearError()
    setLoading(true)
    
    try {
      const parsed = parseYouTubeUrl(url)
      
      if (!parsed) {
        throw new Error('유효하지 않은 YouTube URL입니다.')
      }
      
      const { videoId, videoInfo } = parsed
      const thumbnails = await extractThumbnails(videoId)
      
      if (thumbnails.length === 0) {
        throw new Error('썸네일을 찾을 수 없습니다. 비공개 동영상이거나 존재하지 않는 동영상일 수 있습니다.')
      }
      
      const extractedData: ExtractedData = {
        videoInfo,
        thumbnails,
        extractedAt: new Date()
      }
      
      setCurrentVideo(extractedData)
      addToHistory(extractedData)
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.'
      setError(errorMessage)
      setCurrentVideo(null)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = (thumbnailUrl: string, filename: string) => {
    const link = document.createElement('a')
    link.href = thumbnailUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDownloadAll = () => {
    if (!currentVideo) return
    
    currentVideo.thumbnails.forEach((thumbnail, index) => {
      setTimeout(() => {
        const filename = `youtube_thumbnail_${currentVideo.videoInfo.id}_${thumbnail.quality}.jpg`
        handleDownload(thumbnail.url, filename)
      }, index * 500)
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12 relative">
          <div className="absolute top-0 right-0">
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Youtube className="w-10 h-10 text-youtube-red" />
            <h1 className="text-4xl font-bold text-foreground">
              YouTube Thumbnail Extractor
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            YouTube 동영상의 썸네일을 다양한 해상도로 추출하고 다운로드할 수 있는 도구입니다.
          </p>
        </header>

        {/* URL Input */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>YouTube URL 입력</CardTitle>
            <CardDescription>
              유튜브 동영상 URL을 입력해주세요. (youtube.com/watch?v= 또는 youtu.be/ 형식)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleExtract()}
                disabled={isLoading}
              />
              <Button 
                onClick={handleExtract}
                disabled={isLoading || !url.trim()}
                variant="youtube"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    추출 중...
                  </>
                ) : (
                  '썸네일 추출'
                )}
              </Button>
            </div>
            {error && (
              <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md text-destructive text-sm">
                {error}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        {currentVideo && (
          <div className="space-y-6">
            {/* Video Info */}
            <Card>
              <CardHeader>
                <CardTitle>비디오 정보</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p><span className="font-medium">비디오 ID:</span> {currentVideo.videoInfo.id}</p>
                  <p><span className="font-medium">추출 시간:</span> {currentVideo.extractedAt.toLocaleString()}</p>
                </div>
              </CardContent>
            </Card>

            {/* Thumbnails */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>추출된 썸네일</CardTitle>
                    <CardDescription>
                      총 {currentVideo.thumbnails.length}개의 썸네일이 발견되었습니다.
                    </CardDescription>
                  </div>
                  <Button onClick={handleDownloadAll} size="lg">
                    <Download className="mr-2 h-4 w-4" />
                    모든 썸네일 다운로드
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentVideo.thumbnails.map((thumbnail) => (
                    <Card key={thumbnail.quality} className="overflow-hidden">
                      <div className="aspect-video">
                        <img
                          src={thumbnail.url}
                          alt={`${thumbnail.quality} quality thumbnail`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center mb-3">
                          <span className="font-medium capitalize">
                            {thumbnail.quality}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {thumbnail.width} × {thumbnail.height}
                          </span>
                        </div>
                        <Button
                          onClick={() => {
                            const filename = `youtube_thumbnail_${currentVideo.videoInfo.id}_${thumbnail.quality}.jpg`
                            handleDownload(thumbnail.url, filename)
                          }}
                          className="w-full"
                          variant="outline"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          다운로드
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* History */}
        <div className="mt-12">
          <History />
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 text-muted-foreground text-sm space-y-2">
          <p>이 도구는 YouTube의 공개 썸네일 URL을 사용합니다.</p>
          <p>저작권이 있는 콘텐츠는 적절한 권한 하에 사용해 주세요.</p>
        </footer>
      </div>
    </div>
  )
}