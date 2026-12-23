import markdownNotes from './notes.generated.json' with { type: 'json' }

export const contact = {
  github: 'https://github.com/OverWindow',
  linkedin: 'https://kr.linkedin.com/in/hyunjin-kim-082253396',
  email: 'overwindow@khu.ac.kr',
}

export const labels = {
  ko: {
    skip: '본문으로 건너뛰기',
    menu: '주요 메뉴',
    profile: '프로필로 돌아가기',
    showSketch: '프로필 그림 보기',
    showPhoto: '프로필 사진 보기',
    react: '하트 띄우기. 길게 누르면 웃는 얼굴을 거쳐 왕관을 쓴 얼굴로 바뀝니다.',
    education: '학력',
    service: '병역',
    projects: '프로젝트',
    publications: '논문',
    awards: '수상',
    certifications: '자격증',
    timeline: '타임라인',
    notes: '개발 기록',
    viewNotes: '개발 기록 전체 보기',
    allNotes: '개발 기록 목록',
    otherNotes: '다른 개발 기록',
    now: '현재',
    top: '맨 위로',
    intro: ['AI 시대에 굳이 직접 그렸습니다.', '사진을 눌러 제 고집을 확인하세요.'],
    profileDescription: '개발자 김현진의 프로젝트와 개발 기록. UNIGATE에서 한국어 학습 서비스 TOPIQ를 주로 개발하며, MyAniTrack을 만들고 운영합니다.',
    timelineDescription: '김현진의 프로젝트와 대회, 연구, 수상, 자격 취득 기록을 연도별로 정리했습니다.',
    notesDescription: '김현진이 TOPIQ, UNIGATE, MyAniTrack을 개발하며 겪은 문제와 해결 과정을 기록합니다.',
  },
  en: {
    skip: 'Skip to content',
    menu: 'Main navigation',
    profile: 'Back to profile',
    showSketch: 'Show profile sketch',
    showPhoto: 'Show profile photo',
    react: 'Float a heart. Hold for a smile, then a crown.',
    education: 'Education',
    service: 'Military Service',
    projects: 'Projects',
    publications: 'Publications',
    awards: 'Awards',
    certifications: 'Certifications',
    timeline: 'Timeline',
    notes: 'Writing',
    viewNotes: 'View all posts',
    allNotes: 'All posts',
    otherNotes: 'Other posts',
    now: 'Present',
    top: 'Back to top',
    intro: ['AI exists. I drew this by hand anyway.', 'Tap my photo to see how stubborn I am.'],
    profileDescription: 'Hyunjin Kim’s projects and engineering notes. I work on TOPIQ, a Korean learning platform at UNIGATE, and build and run MyAniTrack.',
    timelineDescription: 'Explore Hyunjin Kim’s projects, competitions, research, awards and certifications by year.',
    notesDescription: 'How Hyunjin Kim solved problems while building TOPIQ, UNIGATE and MyAniTrack.',
  },
}

export type Language = keyof typeof labels

function period(start: string, end: string) {
  const date = end === 'present'
    ? { ko: start + ' — ' + labels.ko.now, en: start + ' — ' + labels.en.now }
    : start + ' — ' + end
  return { start, end, date }
}

export const education = [
  {
    ...period('2023.03', 'present'),
    title: {
      ko: '경희대학교 소프트웨어융합학과',
      en: 'Kyung Hee University, Department of Software Convergence',
    },
    detail: { ko: '학부 재학 중', en: 'Undergraduate' },
    description: { ko: 'GPA 4.13 / 4.3 (2026년 1학기 기준)', en: 'GPA 4.13 / 4.3 (as of Spring 2026)' },
  },
]

export const service = [
  {
    ...period('2024.07', '2025.10'),
    title: { ko: '육군 5군단 C4I 운용병', en: 'C4I Operator, ROK Army V Corps' },
    detail: { ko: '서버 운용', en: 'Server operations' },
  },
]

const unigateCard = {
  email: 'overwindow@unigate.kr',
  ko: { title: 'AI & 데이터 사이언스 총괄', name: '김현진', mobile: '010 9882 6438' },
  en: { title: 'Head of AI & Data Science', name: 'Hyunjin Kim', mobile: '+82 10 9882 6438' },
}

export type BusinessCardInfo = typeof unigateCard

export const projects = [
  {
    sites: [
      { name: 'TOPIQ', url: 'https://topiq.unigate.kr/' },
      { name: 'UNIGATE', url: 'https://unigate.kr/' },
    ],
    start: '2026.08',
    role: 'AI & Data Head',
    card: unigateCard,
    description: {
      ko: '한국 유학을 준비하는 인도네시아 학생을 위한 UNIGATE의 한국어 학습 서비스',
      en: 'UNIGATE’s Korean learning platform for Indonesian students preparing to study in Korea',
    },
  },
  {
    sites: [
      { name: 'MyAniTrack', url: 'https://www.myanitrack.com/' },
      { name: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.myanitrack.app' },
      { name: 'App Store', url: 'https://apps.apple.com/kr/app/마이애니트랙/id6818775117' },
    ],
    start: '2025.12',
    role: 'Developer',
    description: {
      ko: '애니메이션 감상 기록을 바탕으로 취향을 분석하고 작품을 추천하는 서비스',
      en: 'Personal anime tracking, viewing insights and recommendations',
    },
  },
]

export const publications = [
  {
    title: {
      ko: '이미지 기반 생성 모델의 프롬프트를 위한 적응적 선택과 집중 계층 구조',
      en: 'Adaptively Focusing and Selecting Layer for image-to-image Prompt Generation',
    },
    detail: {
      ko: '한국소프트웨어종합학술대회(KSC) · 학부생 논문 · 제1저자',
      en: 'Korea Software Congress (KSC) · Undergraduate paper · First author',
    },
    date: '2023.12',
    url: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11705542',
  },
  {
    title: {
      ko: '구성 공간의 유형 식별을 위한 객체 기반의 군집 분석 방법',
      en: 'Object-Centric Clustering Analysis Method for Indoor Space Type Classification',
    },
    detail: {
      ko: '한국소프트웨어종합학술대회(KSC) · 학부생 논문 · 제2저자',
      en: 'Korea Software Congress (KSC) · Undergraduate paper · Second author',
    },
    date: '2023.12',
    url: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11705553',
  },
]

// Newest first. The homepage shows the first three entries.
export const notes = [
  { ...markdownNotes['ai-ssg'], project: 'Profile', date: '2026-12-19' },
  {
    slug: 'topiq-word-lookup',
    project: 'TOPIQ',
    date: '2026-12-18',
    ko: {
      title: '‘도왔어요’를 누르면 ‘돕다’가 나오기까지',
      paragraphs: [
        '한국어를 처음 배우는 사람이 예문에서 ‘도왔어요’를 만났을 때, 사전에 ‘돕다’를 입력해야 한다는 걸 어떻게 알 수 있을까요? 읽던 문장을 그대로 두고 단어를 누르면 뜻이 보이도록 만들었습니다.',
        '예문을 펼칠 때 브라우저에서 Garu로 문장을 분석해 각 단어의 위치와 기본형, 품사를 연결합니다. 뜻풀이는 단어를 눌렀을 때만 Django가 PostgreSQL에 저장한 한국어기초사전에서 찾습니다.',
        '모바일 환경을 모사한 Edge에서 첫 예문을 열고 단어를 누를 수 있기까지 캐시가 없을 때는 3.95초, 있을 때는 0.59초가 걸렸습니다. 각각 세 번 측정한 중앙값입니다.',
        '아직 ‘골목길을 걸어요’의 ‘걸어요’를 ‘걸다’로 분석할 때가 있습니다. 다음에는 이런 표현을 실제 예문에서 모아 기본형을 제대로 찾는지 검증하려고 합니다.',
      ],
    },
    en: {
      title: 'How a tap on 도왔어요 leads to 돕다',
      paragraphs: [
        'How would a beginner know to look up 돕다 when they see 도왔어요 in a Korean sentence? I wanted readers to be able to tap the word and see its meaning without leaving the sentence.',
        'When the reader opens an example, Garu runs in the browser and maps each word to its position, dictionary form and part of speech. Only when the reader taps a word does Django look up the definition in a PostgreSQL copy of the Basic Korean Dictionary.',
        'In Edge with mobile emulation, the first example became interactive in 3.95 seconds with an empty cache and 0.59 seconds with a warm cache. Both figures are medians of three runs.',
        'There are still ambiguous cases. In 골목길을 걸어요, the analyzer sometimes reads the verb as 걸다 instead of 걷다. My next step is to collect these examples and test them in context.',
      ],
    },
  },
  {
    slug: 'unigate-tts-worker',
    project: 'UNIGATE',
    date: '2026-12-18',
    ko: {
      title: '3초마다 실행되던 TTS 워커를 없앤 이유',
      paragraphs: [
        '긴 TOPIK 지문을 음성으로 바꾸다가 분당 요청 한도에 걸렸습니다. 생성 간격을 늘려도 같은 오류가 반복돼, 요청이 들어와 음성 파일로 저장되기까지의 과정을 따라가 봤습니다.',
        '별도 워커가 3초마다 작업 테이블을 조회하고 있었습니다. 음성을 만드는 사람은 저 혼자였고, 작업을 여러 곳에 나눠 처리할 이유도 없었습니다.',
        '워커와 큐 테이블을 없애고 필요할 때 직접 음성 합성 API를 호출하도록 바꿨습니다. 파일을 기다리는 시간은 조금 길어졌지만 요청 시점을 직접 제어하고 오류가 난 지점을 추적하기 쉬워졌습니다.',
      ],
    },
    en: {
      title: 'Why I removed a TTS worker that polled every three seconds',
      paragraphs: [
        'I kept hitting the per-minute request limit while generating audio for long TOPIK passages. Increasing the interval did not help, so I traced a request from the initial action to the saved audio file.',
        'A worker was checking a queue table every three seconds. I was the only person generating audio, and there was no need to distribute the work.',
        'I removed the worker and its queue table. Now I call the speech API directly on demand. I wait a little longer for a file, but I can control when requests go out and trace errors more easily.',
      ],
    },
  },
  {
    slug: 'myanitrack-instagram-replies',
    project: 'MyAniTrack',
    date: '2026-12-18',
    ko: {
      title: '인스타그램 자동 응답 서버를 분리한 이유',
      paragraphs: [
        '마케팅 팀원이 인스타그램 이벤트를 제안했습니다. 특정 댓글을 달면 참여자에게 메시지를 보내고, 팔로우를 확인한 뒤 직접 만든 배경화면을 전달하는 방식이었습니다.',
        '메인 서비스가 잠시 멈추더라도 이벤트 참여자에게는 답장이 가야 했습니다. 그래서 응답 처리는 별도 인스턴스에서 실행하고, 대상 게시물과 댓글 조건은 기존 관리자 화면에서 API로 설정할 수 있게 했습니다.',
        '제 계정으로 참여 과정을 테스트한 뒤 팀원에게 설정 방법을 문서로 전달했습니다. 이제 이벤트마다 개발자가 코드를 수정할 필요 없이 담당자가 직접 조건을 바꿀 수 있습니다.',
      ],
    },
    en: {
      title: 'Why Instagram replies run on a separate server',
      paragraphs: [
        'A teammate wanted to run an Instagram giveaway. When someone posted a matching comment, we would send a message, check that they followed the account and share a custom wallpaper.',
        'Participants still needed a reply if the main site went down. I put the reply service on its own instance and exposed the post and comment rules through an API in our existing admin interface.',
        'I tested the flow with my own account and wrote a setup guide. The marketing team can now change the rules for each event without a code change.',
      ],
    },
  },
]

export type Note = (typeof notes)[number]

export const awards = [
  {
    date: '2026.05',
    title: { ko: 'SW중심대학 AI 문제해결챌린지 (ICAC 2026)', en: 'Inter Campus AI Challenge (ICAC 2026)' },
    detail: { ko: '최우수상', en: 'Top Excellence Award' },
    url: 'https://swedu.khu.ac.kr/bbs/board.php?bo_table=07_02&wr_id=593',
  },
  {
    date: '2023.12',
    title: { ko: 'KSC 학부생/주니어 논문경진대회', en: 'KSC Undergraduate & Junior Paper Competition' },
    detail: { ko: '우수상', en: 'Excellence Award' },
    url: 'https://github.com/OverWindow/YoloDiffusion',
  },
  {
    date: '2021.07',
    title: { ko: '저글링 남고부 단체전', en: 'Team Juggling, High School Boys’ Division' },
    detail: { ko: '1위', en: '1st Place' },
  },
]

export const certifications = [
  {
    date: '2026.10',
    title: { ko: 'TOPCIT', en: 'TOPCIT' },
    detail: { ko: '730점', en: '730' },
  },
  {
    date: '2026.02',
    title: { ko: 'TOEFL', en: 'TOEFL' },
    detail: { ko: '110점', en: '110' },
  },
  {
    date: '2025.03',
    title: { ko: 'OPIc', en: 'OPIc' },
    detail: { ko: 'IH', en: 'IH' },
  },
  {
    date: '2024.12',
    title: { ko: 'JLPT N3', en: 'JLPT N3' },
    detail: { ko: '132점', en: '132' },
  },
  {
    date: '2023.12',
    title: { ko: '정보처리기능사', en: 'Craftsman Information Processing' },
    detail: { ko: '합격', en: 'Passed' },
  },
  {
    date: '2022.02',
    title: { ko: 'TOEIC', en: 'TOEIC' },
    detail: { ko: '940점', en: '940' },
    expired: true,
  },
]
