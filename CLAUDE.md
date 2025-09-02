# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# YouTube Thumbnail Extractor

## Project Overview
YouTube 동영상의 썸네일을 다양한 해상도로 추출하고 다운로드할 수 있는 웹 애플리케이션.
마케터와 콘텐츠 크리에이터를 위한 간편한 썸네일 분석 및 수집 도구.

## Core Features
- YouTube URL 입력으로 모든 해상도 썸네일 자동 추출
- 다양한 썸네일 품질 옵션 (maxresdefault, sddefault, hqdefault, mqdefault, default)
- 원클릭 다운로드 및 일괄 다운로드
- 썸네일 미리보기 및 비교
- 동영상 메타데이터 표시
- 히스토리 기능 (최근 추출한 썸네일 목록) - localStorage에 영구 저장
- 다크모드 지원

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand 5.x (슬라이스 패턴)
- **Icons**: Lucide React
- **Package Manager**: npm

## Project Structure
```
youtube-thumbnail-extractor/
├── src/
│   ├── components/
│   │   ├── UrlInput.tsx        # URL 입력 컴포넌트
│   │   ├── ThumbnailGrid.tsx   # 썸네일 그리드 표시
│   │   ├── VideoInfo.tsx       # 비디오 정보 표시
│   │   └── History.tsx         # 히스토리 관리
│   ├── utils/
│   │   ├── youtube.ts          # YouTube URL 파싱 및 API
│   │   └── download.ts         # 다운로드 기능
│   ├── types/
│   │   └── index.ts            # TypeScript 타입 정의
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
└── CLAUDE.md
```

## Key Implementation Details

### YouTube Thumbnail URL Pattern
```typescript
// YouTube 썸네일 URL 구조
const getThumbnailUrls = (videoId: string) => ({
  maxres: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,  // 1280x720
  standard: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`,     // 640x480
  high: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,         // 480x360
  medium: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,       // 320x180
  default: `https://img.youtube.com/vi/${videoId}/default.jpg`         // 120x90
});
```

### URL Parsing Logic
```typescript
// YouTube URL에서 Video ID 추출
// 지원 형식:
// - https://www.youtube.com/watch?v=VIDEO_ID
// - https://youtu.be/VIDEO_ID
// - https://m.youtube.com/watch?v=VIDEO_ID
// - https://www.youtube.com/embed/VIDEO_ID
```

## Development Guidelines

### Code Style
- 함수형 컴포넌트와 React Hooks 사용
- TypeScript strict mode 활성화
- 명확한 변수명 사용 (예: extractVideoId, downloadThumbnail)
- 에러 처리 필수 (잘못된 URL, 네트워크 오류 등)

### User Experience
- 즉각적인 피드백 (로딩 상태, 에러 메시지)
- 반응형 디자인 (모바일, 태블릿, 데스크톱)
- 키보드 단축키 지원 (Ctrl+V로 붙여넣기 후 자동 추출)
- 드래그 앤 드롭으로 URL 입력 지원

### Error Handling
- 잘못된 YouTube URL 형식 검증
- 비공개/삭제된 동영상 처리
- 네트워크 오류 시 재시도 옵션
- 사용자 친화적 에러 메시지

## API Integration (Optional)
```javascript
// YouTube Data API v3 사용 시 (선택사항)
// - 동영상 제목, 채널, 조회수 등 메타데이터 획득
// - API 키 필요 (환경 변수로 관리)
// 
// 또는 API 없이 순수 클라이언트 구현:
// - 썸네일 URL 직접 구성
// - CORS 우회를 위한 프록시 서버 고려
```

## Common Commands
```bash
# 개발 서버 시작
npm run dev

# 빌드
npm run build

# 타입 체크
npm run type-check

# 테스트
npm run test
```

## Features Roadmap
- ✅ 기본 URL 입력 및 썸네일 추출
- ✅ 모든 해상도 썸네일 표시
- ✅ 개별/일괄 다운로드
- ✅ 히스토리 기능 (LocalStorage)
- ⬜ 비디오 메타데이터 표시
- ⬜ 플레이리스트 일괄 처리
- ⬜ 썸네일 비교 도구
- ⬜ Chrome Extension 버전

## Performance Considerations
- 이미지 lazy loading 구현
- 썸네일 캐싱 (브라우저 캐시 활용)
- 대량 다운로드 시 순차 처리 (동시 요청 제한)

## Security & Privacy
- 클라이언트 사이드 처리 (서버에 데이터 저장 안 함)
- HTTPS 사용
- CSP (Content Security Policy) 헤더 설정
- XSS 방지

## Testing Strategy
- URL 파싱 유닛 테스트
- 다운로드 기능 테스트
- UI 컴포넌트 테스트 (React Testing Library)
- E2E 테스트 (Cypress 또는 Playwright)

## Deployment
- Vercel 또는 Netlify (정적 사이트 호스팅)
- GitHub Pages (무료 호스팅)
- 커스텀 도메인 설정 가능

## Non-Technical Requirements
- 한국어/영어 다국어 지원
- 다크모드 지원
- 접근성 (a11y) 준수
- 직관적인 UI/UX (비개발자도 쉽게 사용)

## Important Notes
- YouTube 서비스 약관 준수
- 저작권 있는 콘텐츠의 적절한 사용
- Rate limiting 고려 (과도한 요청 방지)
- 상업적 사용 시 YouTube API 약관 확인 필요