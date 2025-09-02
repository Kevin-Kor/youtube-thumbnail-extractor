# YouTube Thumbnail Extractor

> YouTube 동영상의 썸네일을 다양한 해상도로 추출하고 다운로드할 수 있는 웹 애플리케이션

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/youtube-thumbnail-extractor)

[![Next.js](https://img.shields.io/badge/Next.js-15.0.3-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-5.x-FF6B35?logo=zustand&logoColor=white)](https://zustand-demo.pmnd.rs/)

## 🚀 주요 기능

- **다양한 해상도 지원**: maxres(1280x720), standard(640x480), high(480x360), medium(320x180), default(120x90)
- **즉시 미리보기**: 썸네일 추출 후 실시간 미리보기 제공
- **개별/일괄 다운로드**: 개별 썸네일 또는 모든 썸네일 한 번에 다운로드
- **히스토리 관리**: 최근 추출한 썸네일 목록 저장 및 관리 (LocalStorage 기반)
- **다크모드**: 시스템 테마에 따른 자동 전환 및 수동 설정
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기 지원

## 🛠 기술 스택

- **Frontend Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand 5.x
- **Icons**: Lucide React
- **Theme**: next-themes
- **Package Manager**: npm

## 📦 설치 및 실행

### 요구사항
- Node.js 18.x 이상
- npm 또는 yarn

### 설치
```bash
# 저장소 복제
git clone https://github.com/your-username/youtube-thumbnail-extractor.git
cd youtube-thumbnail-extractor

# 의존성 설치
npm install
```

### 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 애플리케이션을 확인하세요.

### 프로덕션 빌드
```bash
npm run build
npm start
```

## 📋 사용법

1. **YouTube URL 입력**: 추출하고 싶은 YouTube 동영상 URL을 입력창에 붙여넣습니다.
   - 지원 형식: `youtube.com/watch?v=VIDEO_ID`, `youtu.be/VIDEO_ID`

2. **썸네일 추출**: "썸네일 추출" 버튼을 클릭하여 모든 해상도의 썸네일을 가져옵니다.

3. **미리보기 및 다운로드**: 
   - 각 썸네일을 개별적으로 다운로드
   - "모든 썸네일 다운로드" 버튼으로 일괄 다운로드

4. **히스토리 관리**: 
   - 이전에 추출한 썸네일 목록 확인
   - 히스토리에서 이전 추출 결과 불러오기
   - 개별 항목 삭제 또는 전체 히스토리 초기화

## 🎨 스크린샷

### 메인 화면 (라이트 모드)
![Main Interface Light](./docs/images/main-light.png)

### 썸네일 추출 결과
![Thumbnail Results](./docs/images/thumbnail-results.png)

### 다크 모드
![Dark Mode](./docs/images/main-dark.png)

## 🔧 개발자 정보

### 프로젝트 구조
```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # 글로벌 스타일
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 메인 페이지
├── components/            # React 컴포넌트
│   ├── ui/               # shadcn/ui 기본 컴포넌트
│   ├── history.tsx       # 히스토리 컴포넌트
│   ├── theme-provider.tsx # 테마 프로바이더
│   └── theme-toggle.tsx  # 테마 토글 버튼
├── hooks/                # 커스텀 훅
│   └── use-persistence.tsx # 데이터 영속성 훅
├── store/                # Zustand 스토어
│   ├── slices/           # 스토어 슬라이스
│   └── index.ts          # 메인 스토어
├── types/                # TypeScript 타입 정의
│   └── index.ts
└── utils/                # 유틸리티 함수
    ├── download.ts       # 다운로드 관련 유틸리티
    └── youtube.ts        # YouTube URL 파싱 및 API
```

### 스크립트 명령어
```bash
npm run dev          # 개발 서버 시작
npm run build        # 프로덕션 빌드
npm run start        # 프로덕션 서버 시작
npm run lint         # ESLint 실행
npm run type-check   # TypeScript 타입 체크
```

### YouTube 썸네일 URL 패턴
```typescript
const getThumbnailUrls = (videoId: string) => ({
  maxresdefault: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,  // 1280x720
  sddefault: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`,          // 640x480
  hqdefault: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,          // 480x360
  mqdefault: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,          // 320x180
  default: `https://img.youtube.com/vi/${videoId}/default.jpg`               // 120x90
});
```

## 🚀 배포

### Vercel 배포 (권장)

#### 원클릭 배포
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/youtube-thumbnail-extractor)

#### 수동 배포
1. Vercel 계정에 로그인
2. GitHub 저장소 연결
3. 자동 배포 설정 완료

#### CLI 배포
```bash
npm run deploy          # 프로덕션 배포
npm run deploy:preview  # 미리보기 배포
```

프로젝트에는 `vercel.json` 설정 파일이 포함되어 있어 즉시 배포 가능합니다.

### 기타 플랫폼
- **Netlify**: `npm run build` 후 `.next` 폴더 배포
- **GitHub Pages**: Static export 설정 후 배포
- **Docker**: 프로덕션용 Docker 이미지 빌드

## 🔒 보안 및 개인정보 보호

- **클라이언트 사이드 처리**: 모든 데이터는 브라우저에서 처리되며 서버에 전송되지 않습니다
- **HTTPS 사용**: 모든 API 요청은 HTTPS를 통해 이루어집니다
- **LocalStorage 저장**: 히스토리 데이터는 사용자 브라우저에만 저장됩니다
- **개인정보 수집 없음**: 사용자의 개인정보를 수집하거나 저장하지 않습니다

## ⚖️ 법적 고지

- 이 도구는 YouTube의 공개 썸네일 URL을 활용합니다
- YouTube 서비스 약관을 준수하여 사용해 주세요
- 저작권이 있는 콘텐츠는 적절한 권한 하에 사용해 주세요
- 상업적 사용 시 YouTube API 약관을 확인해 주세요

## 🤝 기여하기

프로젝트 개선에 기여해 주세요!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🔗 관련 링크

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Zustand](https://github.com/pmndrs/zustand)

## 📞 문의

프로젝트에 대한 질문이나 제안이 있으시면 Issue를 생성해 주세요.

---

**Made with ❤️ for content creators and marketers**