import type { ThumbnailInfo } from '../types';

interface DownloadProgressInfo {
  videoId: string
  quality: string
  progress: number
  status: 'downloading' | 'completed' | 'error'
}

/**
 * 파일을 다운로드합니다.
 */
export async function downloadFile(url: string, filename: string): Promise<void> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`다운로드 실패: ${response.status}`);
    }
    
    const blob = await response.blob();
    const downloadUrl = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
    URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    console.error('Download error:', error);
    throw error;
  }
}

/**
 * 썸네일을 다운로드합니다.
 */
export async function downloadThumbnail(
  thumbnail: ThumbnailInfo, 
  videoId: string,
  videoTitle?: string
): Promise<void> {
  const sanitizedTitle = videoTitle ? sanitizeFilename(videoTitle) : videoId;
  const filename = `${sanitizedTitle}_${thumbnail.quality}_${thumbnail.width}x${thumbnail.height}.jpg`;
  
  await downloadFile(thumbnail.url, filename);
}

/**
 * 여러 썸네일을 순차적으로 다운로드합니다.
 */
export async function downloadMultipleThumbnails(
  thumbnails: ThumbnailInfo[],
  videoId: string,
  videoTitle?: string,
  onProgress?: (progress: DownloadProgressInfo) => void
): Promise<void> {
  for (let i = 0; i < thumbnails.length; i++) {
    const thumbnail = thumbnails[i];
    
    try {
      onProgress?.({
        videoId,
        quality: thumbnail.quality,
        progress: (i / thumbnails.length) * 100,
        status: 'downloading'
      });
      
      await downloadThumbnail(thumbnail, videoId, videoTitle);
      
      // 다운로드 간 잠시 대기 (서버 부하 방지)
      await new Promise(resolve => setTimeout(resolve, 500));
      
      onProgress?.({
        videoId,
        quality: thumbnail.quality,
        progress: ((i + 1) / thumbnails.length) * 100,
        status: 'completed'
      });
    } catch (error) {
      onProgress?.({
        videoId,
        quality: thumbnail.quality,
        progress: ((i + 1) / thumbnails.length) * 100,
        status: 'error'
      });
      throw error;
    }
  }
}

/**
 * ZIP 파일로 썸네일들을 압축하여 다운로드합니다. (선택적 기능)
 * 실제 구현을 위해서는 JSZip 라이브러리가 필요합니다.
 */
export async function downloadAsZip(
  thumbnails: ThumbnailInfo[],
  videoId: string,
  videoTitle?: string
): Promise<void> {
  // JSZip 라이브러리가 있다면 구현 가능
  // 현재는 개별 다운로드로 대체
  console.warn('ZIP 다운로드는 아직 구현되지 않았습니다. 개별 다운로드를 진행합니다.');
  await downloadMultipleThumbnails(thumbnails, videoId, videoTitle);
}

/**
 * 파일명에서 유효하지 않은 문자들을 제거합니다.
 */
export function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[<>:"/\\|?*]/g, '') // Windows 금지 문자
    .replace(/\s+/g, '_') // 공백을 언더스코어로
    .substring(0, 100); // 길이 제한
}

/**
 * 파일 크기를 가져옵니다.
 */
export async function getFileSize(url: string): Promise<number | null> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    const contentLength = response.headers.get('content-length');
    return contentLength ? parseInt(contentLength, 10) : null;
  } catch {
    return null;
  }
}

/**
 * 썸네일에 파일 크기 정보를 추가합니다.
 */
export async function addFileSizeInfo(thumbnails: ThumbnailInfo[]): Promise<ThumbnailInfo[]> {
  const promises = thumbnails.map(async (thumbnail) => {
    const size = await getFileSize(thumbnail.url);
    return { ...thumbnail, size: size || undefined };
  });
  
  return Promise.all(promises);
}