# 김현진 · Hyunjin Kim

프로젝트와 이력, 개발하면서 풀었던 문제를 한국어와 영어로 소개하는 개인 사이트입니다. React, TypeScript, Vite로 만들었습니다.

홈에서 프로필 사진을 누르면 손그림으로 뒤집힙니다. 오른쪽 아래 얼굴 버튼을 누르면 안경, 큐브, 하트, 여러 표정 중 하나가 떠오릅니다.

## 로컬 실행

Node.js 24와 npm으로 빌드를 확인했습니다. Vite가 지원하는 Node.js 버전 범위는 `^20.19.0 || >=22.12.0`입니다. 프로젝트 루트에서 다음 명령을 실행하세요.

```sh
npm ci
npm run dev
```

터미널에 표시된 주소를 열면 됩니다. 기본 주소는 [localhost:5173](http://localhost:5173/)입니다.

| 화면 | 경로 |
| --- | --- |
| 프로필과 최근 글 3개 | `/` |
| 개발 기록 목록 | `/notes/` |
| 개별 글 | `/notes/<slug>/` |

기본 언어는 한국어입니다. 상단에서 **EN**을 누르거나 주소 뒤에 `?lang=en`을 붙이면 영어로 볼 수 있습니다.

## 내용 수정

프로필 문구, 연락처, 이력, 프로젝트와 개발 기록은 [src/content.ts](src/content.ts)에서 관리합니다. 홈 구성은 [src/App.tsx](src/App.tsx), 글 목록과 본문은 [src/Notes.tsx](src/Notes.tsx)에서 수정합니다.

### 개발 기록 추가

1. `notes` 배열의 첫 번째 항목을 복사해 맨 앞에 넣습니다. 홈에는 배열 순서대로 처음 세 글이 표시됩니다.
2. `slug`에 다른 글과 겹치지 않는 영문 주소를 넣고 `project`에 프로젝트 이름을 적습니다.
3. `ko`와 `en`에 각각 `title`과 `paragraphs`를 작성합니다. 문단은 언어별로 하나 이상 넣습니다.

빌드할 때 [vite.config.ts](vite.config.ts)가 글마다 `dist/notes/<slug>/index.html`을 생성합니다. 한국어 제목과 첫 문단이 각 페이지의 제목과 설명으로 들어갑니다.

### 사진과 리액션 수정

| 항목 | 파일 |
| --- | --- |
| 프로필 사진과 손그림 | [profile.jpg](public/profile.jpg), [profile-sketch.png](public/profile-sketch.png) |
| 안경 그림 | [reaction-glasses.png](public/reaction-glasses.png) |
| 큐브, 하트, 표정 그림 | [reactions.png](public/reactions.png) |
| 버튼 위치와 애니메이션 | [src/style.css](src/style.css) |

[src/Reactions.tsx](src/Reactions.tsx)의 `cutoffs`는 그림별 누적 확률을 정합니다. 안경은 별도 이미지를 쓰며 `isGlasses`가 참일 때만 기본 크기에 1.15를 곱합니다.

## 빌드와 배포

```sh
npm run build
npm run preview
```

빌드 명령은 타입 검사를 거쳐 `dist/`에 배포 파일을 만듭니다. 미리보기에서 개별 글 주소를 직접 열어 확인할 수 있습니다.

정적 호스팅에서는 `dist/`의 내용을 도메인 루트에 배포합니다. 링크와 이미지 경로는 `/`를 기준으로 하며, 각 디렉터리에서 `index.html`이 열려야 합니다.
