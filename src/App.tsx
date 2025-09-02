import React, { useState } from 'react';
import UrlInput from './components/UrlInput';
import { parseYouTubeUrl, extractThumbnails } from './utils/youtube';
import type { ExtractedData } from './types';

function App() {
  const [currentVideo, setCurrentVideo] = useState<ExtractedData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExtract = async (url: string) => {
    setError(null);
    setIsLoading(true);

    try {
      const parsed = parseYouTubeUrl(url);
      
      if (!parsed) {
        throw new Error('유효하지 않은 YouTube URL입니다.');
      }

      const { videoId, videoInfo } = parsed;
      const thumbnails = await extractThumbnails(videoId);

      if (thumbnails.length === 0) {
        throw new Error('썸네일을 찾을 수 없습니다. 비공개 동영상이거나 존재하지 않는 동영상일 수 있습니다.');
      }

      const extractedData: ExtractedData = {
        videoInfo,
        thumbnails,
        extractedAt: new Date()
      };

      setCurrentVideo(extractedData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
      setError(errorMessage);
      setCurrentVideo(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📺 YouTube Thumbnail Extractor
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            YouTube 동영상의 썸네일을 다양한 해상도로 추출하고 다운로드할 수 있는 도구입니다.
          </p>
        </header>

        {/* URL Input */}
        <UrlInput 
          onExtract={handleExtract}
          isLoading={isLoading}
          error={error}
        />

        {/* Results */}
        {currentVideo && (
          <div className="max-w-6xl mx-auto">
            <div className="card mb-6">
              <h2 className="text-2xl font-bold mb-4">추출된 썸네일</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentVideo.thumbnails.map((thumbnail) => (
                  <div key={thumbnail.quality} className="thumbnail-card">
                    <img
                      src={thumbnail.url}
                      alt={`${thumbnail.quality} quality thumbnail`}
                      className="w-full h-auto rounded-lg mb-3"
                      loading="lazy"
                    />
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium capitalize">{thumbnail.quality}</span>
                        <span className="text-sm text-gray-600">
                          {thumbnail.width} × {thumbnail.height}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = thumbnail.url;
                          link.download = `youtube_thumbnail_${currentVideo.videoInfo.id}_${thumbnail.quality}.jpg`;
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                        className="btn-primary w-full"
                      >
                        다운로드
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bulk Download */}
            <div className="card text-center">
              <button
                onClick={() => {
                  currentVideo.thumbnails.forEach((thumbnail, index) => {
                    setTimeout(() => {
                      const link = document.createElement('a');
                      link.href = thumbnail.url;
                      link.download = `youtube_thumbnail_${currentVideo.videoInfo.id}_${thumbnail.quality}.jpg`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }, index * 500); // 500ms 간격으로 다운로드
                  });
                }}
                className="btn-primary text-lg px-8 py-3"
              >
                모든 썸네일 다운로드 ({currentVideo.thumbnails.length}개)
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 text-gray-500 text-sm">
          <p>이 도구는 YouTube의 공개 썸네일 URL을 사용합니다.</p>
          <p>저작권이 있는 콘텐츠는 적절한 권한 하에 사용해 주세요.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;