import React, { useState, useRef, useEffect } from 'react';

interface UrlInputProps {
  onExtract: (url: string) => void;
  isLoading: boolean;
  error: string | null;
}

export default function UrlInput({ onExtract, isLoading, error }: UrlInputProps) {
  const [url, setUrl] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ctrl+V 단축키 지원
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim() && !isLoading) {
      onExtract(url.trim());
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
      }
    } catch (err) {
      console.warn('클립보드 읽기 실패:', err);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const droppedText = e.dataTransfer.getData('text/plain');
    if (droppedText) {
      setUrl(droppedText);
    }
  };

  const isValidYouTubeUrl = (url: string) => {
    const youtubeRegex = /^https?:\/\/(www\.)?(youtube\.com|youtu\.be)/;
    return youtubeRegex.test(url);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div
          className={`relative transition-all duration-200 ${
            isDragOver ? 'scale-105' : ''
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="YouTube URL을 입력하세요 (예: https://www.youtube.com/watch?v=...)"
            className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors ${
              isDragOver
                ? 'border-red-500 bg-red-50'
                : error
                ? 'border-red-300 bg-red-50'
                : url && isValidYouTubeUrl(url)
                ? 'border-green-300 bg-green-50'
                : 'border-gray-300'
            }`}
            disabled={isLoading}
          />
          
          <button
            type="button"
            onClick={handlePaste}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            disabled={isLoading}
          >
            📋 붙여넣기
          </button>
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={!url.trim() || isLoading || !isValidYouTubeUrl(url)}
            className={`flex-1 py-3 px-6 rounded-lg font-medium transition-colors ${
              !url.trim() || isLoading || !isValidYouTubeUrl(url)
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-red-600 text-white hover:bg-red-700'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                추출 중...
              </span>
            ) : (
              '썸네일 추출'
            )}
          </button>
        </div>
      </form>

      <div className="mt-4 text-sm text-gray-600 space-y-2">
        <p><strong>지원하는 URL 형식:</strong></p>
        <ul className="list-disc list-inside ml-4 space-y-1">
          <li>https://www.youtube.com/watch?v=VIDEO_ID</li>
          <li>https://youtu.be/VIDEO_ID</li>
          <li>https://m.youtube.com/watch?v=VIDEO_ID</li>
        </ul>
        <p className="text-xs text-gray-500">
          💡 팁: Ctrl+V를 누르면 자동으로 클립보드의 URL이 붙여넣어집니다.
        </p>
      </div>
    </div>
  );
}