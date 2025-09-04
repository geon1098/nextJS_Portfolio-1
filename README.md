# 포트폴리오 사이트

개발자 포트폴리오를 위한 Next.js 웹사이트입니다.

## 기술 스택

- **Frontend**: React, Next.js, Tailwind CSS
- **언어**: JavaScript
- **스타일링**: Tailwind CSS

## 시작하기

개발 서버를 실행하려면:

```bash
npm run dev
```

## 빌드

프로덕션용 빌드를 생성하려면:

```bash
npm run build
```

## 배포

빌드된 앱을 실행하려면:

```bash
npm start
```

## 프로젝트 구조

```
src/
├── app/
│   ├── globals.css    # 전역 스타일
│   ├── layout.js      # 루트 레이아웃
│   └── page.js        # 메인 페이지
└── components/
    └── ........
```

## 커스터마이징

- `src/app/page.js`에서 메인 콘텐츠를 수정하세요
- `src/app/layout.js`에서 메타데이터와 레이아웃을 수정하세요
- `src/app/globals.css`에서 전역 스타일을 수정하세요
