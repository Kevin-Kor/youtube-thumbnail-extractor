import type { VideoInfo, ThumbnailInfo, ThumbnailQuality } from '@/types'

/**
 * YouTube URL에서 비디오 ID를 추출합니다.
 * 지원하는 URL 형식:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID  
 * - https://m.youtube.com/watch?v=VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 */
export function extractVideoId(url: string): string | null {
  try {
    const urlObj = new URL(url);
    
    // youtube.com/watch?v=VIDEO_ID
    if (urlObj.hostname.includes('youtube.com') && urlObj.pathname === '/watch') {
      return urlObj.searchParams.get('v');
    }
    
    // youtu.be/VIDEO_ID
    if (urlObj.hostname === 'youtu.be') {
      return urlObj.pathname.slice(1);
    }
    
    // youtube.com/embed/VIDEO_ID
    if (urlObj.hostname.includes('youtube.com') && urlObj.pathname.startsWith('/embed/')) {
      return urlObj.pathname.split('/embed/')[1];
    }
    
    return null;
  } catch {
    return null;
  }
}

/**
 * 비디오 ID의 유효성을 검증합니다.
 */
export function isValidVideoId(videoId: string): boolean {
  return /^[a-zA-Z0-9_-]{11}$/.test(videoId);
}

/**
 * YouTube 썸네일 URL을 생성합니다.
 */
export function getThumbnailUrls(videoId: string): Record<ThumbnailQuality, string> {
  return {
    maxresdefault: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    sddefault: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`, 
    hqdefault: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    mqdefault: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
    default: `https://img.youtube.com/vi/${videoId}/default.jpg`
  };
}

/**
 * 썸네일 품질별 해상도 정보를 반환합니다.
 */
export function getThumbnailResolution(quality: ThumbnailQuality): { width: number; height: number } {
  const resolutions = {
    maxresdefault: { width: 1280, height: 720 },
    sddefault: { width: 640, height: 480 },
    hqdefault: { width: 480, height: 360 },
    mqdefault: { width: 320, height: 180 },
    default: { width: 120, height: 90 }
  };
  
  return resolutions[quality];
}

/**
 * 썸네일 이미지가 존재하는지 확인합니다.
 */
export async function checkThumbnailExists(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * 비디오 ID로부터 모든 사용 가능한 썸네일을 추출합니다.
 */
export async function extractThumbnails(videoId: string): Promise<ThumbnailInfo[]> {
  const urls = getThumbnailUrls(videoId);
  const thumbnails: ThumbnailInfo[] = [];
  
  for (const [quality, url] of Object.entries(urls)) {
    const exists = await checkThumbnailExists(url);
    
    if (exists) {
      const resolution = getThumbnailResolution(quality as ThumbnailQuality);
      thumbnails.push({
        quality: quality as ThumbnailQuality,
        url,
        width: resolution.width,
        height: resolution.height
      });
    }
  }
  
  return thumbnails;
}

/**
 * YouTube URL을 파싱하고 비디오 정보를 추출합니다.
 */
export function parseYouTubeUrl(url: string): { videoId: string; videoInfo: VideoInfo } | null {
  const videoId = extractVideoId(url);
  
  if (!videoId || !isValidVideoId(videoId)) {
    return null;
  }
  
  const videoInfo: VideoInfo = {
    id: videoId
  };
  
  return { videoId, videoInfo };
}