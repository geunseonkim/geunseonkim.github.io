# geunseonkim.github.io

Astro로 만든 개인 블로그. 메뉴는 **홈 / 글 / 나** 3개.

## 실행

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 미리보기
```

## 글 쓰기

`src/content/posts/` 아래에 마크다운 파일을 만든다.

```md
---
title: 글 제목
description: 한 줄 요약 (선택)
date: 2026-12-01
category: study   # retro | study | thoughts
draft: true       # 선택. true면 로컬에서만 보이고 배포에는 안 나감
---
```

- 이미지가 있는 글: `posts/글-이름/index.md` + 같은 폴더에 이미지 → `![설명](./image.png)`
- Mermaid: ` ```mermaid ` 코드블록으로 쓰면 다이어그램으로 그려진다
- 원본 사진은 [Squoosh](https://squoosh.app) 등으로 1~2MB 이하로 줄여서 넣기

## 설정

| 파일 | 내용 |
| --- | --- |
| `src/consts.ts` | 사이트 이름, 이름, GitHub, 이메일, **카테고리 목록**, 보이기/숨기기 스위치 |
| `src/pages/about.astro` | "나" 페이지 (경험, 프로젝트, 기술) |
| `src/styles/global.css` | 색상(라이트/다크), 폰트, 본문 스타일 |
| `astro.config.mjs` | 사이트 주소 (`site`) |

## URL

| 페이지 | 주소 |
| --- | --- |
| 홈 | `/` |
| 글 목록 | `/articles/` |
| 카테고리별 | `/articles/retro/`, `/articles/study/`, `/articles/thoughts/` |
| 글 | `/posts/글-이름/` |
| 나 | `/about/` |
| RSS | `/rss.xml` |

## 배포 (GitHub Pages)

- 주소: https://geunseonkim.github.io
- `main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 자동으로 빌드해서 배포한다 (몇 분 걸림)
- 진행 상황은 GitHub 저장소의 Actions 탭에서 볼 수 있다

## 보이기/숨기기

`src/consts.ts`의 `SHOW`에서 켜고 끈다.

| 스위치 | 내용 |
| --- | --- |
| `homeBio` | 홈의 짧은 소개글 |
| `about` | "나" 페이지 전체 (메뉴의 '나', 소개글, Email, GitHub) |
| `resume` | "나" 페이지 안의 이력 (`about`이 켜져 있어야 보임) |
