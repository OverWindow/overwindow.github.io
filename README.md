# 김현진 · Hyunjin Kim

프로젝트와 이력, 개발하면서 풀었던 문제를 한국어와 영어로 소개하는 개인 사이트입니다. React, TypeScript, Vite로 만들었습니다.

홈에서 프로필 사진을 누르면 손그림으로 뒤집힙니다. 오른쪽 아래 얼굴 버튼을 짧게 누르면 하트가 떠오릅니다. 길게 누르면 그림이 점점 커지면서 0.5초에 웃는 얼굴로, 1.5초에 왕관을 쓴 얼굴로 바뀝니다. 손을 떼면 그때의 그림과 크기로 떠오릅니다. 연달아 누르면 최근 리액션 3개까지만 표시됩니다.

## 로컬 실행

Node.js 24와 npm으로 빌드를 확인했습니다. Vite가 지원하는 Node.js 버전 범위는 `^20.19.0 || >=22.12.0`입니다. 프로젝트 루트에서 다음 명령을 실행하세요.

```sh
npm ci
npm run dev
```

터미널에 표시된 주소를 열면 됩니다. 기본 주소는 [localhost:5173](http://localhost:5173/)입니다.

| 화면 | 한국어 | 영어 |
| --- | --- | --- |
| 프로필과 최근 글 3개 | `/` | `/en/` |
| 타임라인 | `/timeline/` | `/en/timeline/` |
| 개발 기록 목록 | `/notes/` | `/en/notes/` |
| 개별 글 | `/notes/<slug>/` | `/en/notes/<slug>/` |

상단 **KO**와 **EN** 링크로 같은 페이지의 언어를 바꿀 수 있습니다. 기존 `?lang=en` 링크도 JavaScript가 실행되면 영어로 표시됩니다.

타임라인은 연도별로 묶은 목록을 최신순으로 보여줍니다. 기록 유형을 선택해 목록을 좁히고 정렬 버튼으로 최신순과 오래된순을 전환할 수 있습니다.

## 내용 수정

프로필 문구, 연락처, 이력, 프로젝트와 개발 기록은 [src/content.ts](src/content.ts)에서 관리합니다. 홈 구성은 [src/App.tsx](src/App.tsx), 글 목록과 본문은 [src/Notes.tsx](src/Notes.tsx)에서 수정합니다.

### 타임라인 수정

[타임라인](src/Timeline.tsx)은 홈의 학력, 병역, 프로젝트, 논문, 수상, 자격증을 함께 보여줍니다. 타임라인에만 표시할 기록은 [src/timelineData.ts](src/timelineData.ts)의 `milestones`에 추가하세요. 날짜는 시작 월을 `YYYY.MM` 형식으로 쓰고, 분류는 `project`, `activity`, `award`, `certificate` 중 하나를 고릅니다. 노션 포트폴리오에서 선별한 기록은 코드에 저장되며 자동으로 동기화되지 않습니다.

활동 기간을 표시하려면 `end`에 종료 월을 `YYYY.MM` 형식으로 입력합니다. 진행 중인 활동은 `'present'`를 사용하고, 일회성 기록이나 종료일을 모르는 기록은 `end`를 생략합니다.

### 개발 기록 추가

1. [한국어 원문](notes/ai-ssg.ko.md)과 [영어 원문](notes/ai-ssg.en.md)처럼 `notes/<slug>.ko.md`와 `notes/<slug>.en.md`를 작성합니다. 첫 줄의 `# 제목`과 그 아래 첫 평문 문단이 페이지 제목과 설명에 쓰입니다.
2. [src/content.ts](src/content.ts)의 `notes` 배열 맨 앞에 `{ ...markdownNotes['<slug>'], project: '프로젝트명', date: 'YYYY-MM-DD' },`을 추가합니다. `date`에 작성일을 입력하면 홈과 목록, 글 본문에 같은 날짜가 표시됩니다. 홈에는 앞에서부터 세 글이 표시됩니다. 기존 글의 `title`과 `paragraphs` 형식도 지원합니다.
3. `npm run dev` 또는 `npm run build`를 실행하면 [scripts/build-notes.mjs](scripts/build-notes.mjs)가 두 언어의 마크다운을 HTML로 변환합니다. 원문을 바꾼 뒤에는 개발 서버를 다시 시작하세요.

### 사진과 리액션 수정

| 항목 | 파일 |
| --- | --- |
| 프로필 사진 | [384px](public/profile-384.webp), [768px](public/profile-768.webp) |
| 프로필 손그림 | [profile-sketch.png](public/profile-sketch.png) |
| 하트, 웃는 얼굴, 왕관을 쓴 얼굴 | [reactions.png](public/reactions.png) |
| 버튼 위치와 애니메이션 | [src/style.css](src/style.css) |

[원본 사진](assets/profile.jpg)은 배포 파일에 포함되지 않습니다. 사진을 교체할 때는 [scripts/build-portrait.mjs](scripts/build-portrait.mjs)의 `crop` 값을 조정하고 FFmpeg가 설치된 환경에서 `npm run build:portrait`를 실행하세요. 일반 빌드에서는 저장된 WebP 두 장을 그대로 사용합니다.

`reactions.png`는 표에 적힌 순서대로 418×418px 그림을 가로로 배치합니다.

[src/style.css](src/style.css)의 `reaction-art`에서 그림이 바뀌는 시점과 위치를, [src/Reactions.tsx](src/Reactions.tsx)의 `maxReactions`에서 한 번에 표시할 개수를 조정합니다.

## 빌드와 배포

```sh
npm run build
npm run preview
```

빌드할 때 [vite.config.ts](vite.config.ts)가 React의 `renderToString`으로 홈, 타임라인, 개발 기록 목록, 개별 글의 본문을 언어별로 생성합니다. 각 주소에 대응하는 `dist/` 하위 폴더에 `index.html`을 저장합니다. 브라우저에서는 [src/main.tsx](src/main.tsx)가 `hydrateRoot`로 기존 HTML에 프로필 뒤집기와 리액션 등 상호작용을 연결합니다.

정적 HTML을 확인하려면 `npm run preview`로 연 페이지에서 **페이지 소스 보기**를 선택하세요. `<main>` 안에 소개 문구나 글 본문이 보입니다. `npm run dev`에서는 브라우저가 React를 실행해 본문을 만듭니다.

정적 호스팅에서는 `dist/`의 내용을 도메인 루트에 배포합니다. 링크와 이미지 경로는 `/`를 기준으로 하며, 각 디렉터리에서 `index.html`이 열려야 합니다.
