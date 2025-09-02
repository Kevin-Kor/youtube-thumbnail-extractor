'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useHistory, useRemoveFromHistory, useClearHistory, useSetCurrentVideo } from '@/store'
import { History as HistoryIcon, Trash2, Clock, Youtube } from 'lucide-react'
import { ExtractedData } from '@/types'
export function History() {
  const history = useHistory()
  const removeFromHistory = useRemoveFromHistory()
  const clearHistory = useClearHistory()
  const setCurrentVideo = useSetCurrentVideo()

  const handleLoadFromHistory = (item: ExtractedData) => {
    setCurrentVideo(item)
  }

  const handleRemoveItem = (id: string) => {
    removeFromHistory(id)
  }

  const handleClearAll = () => {
    clearHistory()
  }

  if (history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <HistoryIcon className="h-5 w-5" />
            <CardTitle>히스토리</CardTitle>
          </div>
          <CardDescription>
            최근 추출한 썸네일 목록이 여기에 표시됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-8">
            <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>아직 추출한 썸네일이 없습니다.</p>
            <p className="text-sm mt-2">YouTube URL을 입력해서 썸네일을 추출해보세요.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HistoryIcon className="h-5 w-5" />
            <div>
              <CardTitle>히스토리</CardTitle>
              <CardDescription>
                총 {history.length}개의 항목
              </CardDescription>
            </div>
          </div>
          <Button
            onClick={handleClearAll}
            variant="outline"
            size="sm"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            전체 삭제
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {history.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <Youtube className="h-5 w-5 text-youtube-red flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    Video ID: {item.videoInfo.id}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {item.extractedAt.toLocaleString()}
                    </span>
                    <span>
                      {item.thumbnails.length}개 썸네일
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button
                  onClick={() => handleLoadFromHistory(item)}
                  variant="outline"
                  size="sm"
                >
                  불러오기
                </Button>
                <Button
                  onClick={() => handleRemoveItem(item.id)}
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}