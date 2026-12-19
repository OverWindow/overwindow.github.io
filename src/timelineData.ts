import { awards, certifications, education, projects, publications, service, type Language } from './content.ts'

export type Category = 'project' | 'activity' | 'award' | 'certificate'

export type Entry = {
  date: string // YYYY.MM, using the start month for a period
  end?: string // Inclusive YYYY.MM or 'present'. Omit for a single milestone.
  category: Category
  title: Record<Language, string>
  detail: Record<Language, string>
  url?: string
  expired?: boolean
}

// Portfolio milestones that aren't on the profile.
const milestones: Entry[] = [
  {
    date: '2026.11',
    category: 'activity',
    title: { ko: '경희대 AI Challenge', en: 'Kyung Hee University AI Challenge' },
    detail: { ko: '예선 개인 참가', en: 'Individual entry in the qualifying round' },
  },
  {
    date: '2026.10',
    category: 'certificate',
    title: { ko: 'TOPIK II', en: 'TOPIK II' },
    detail: { ko: '6급 · 541점', en: 'Level 6 · 541' },
  },
  {
    date: '2026.09',
    category: 'project',
    title: { ko: '상사어 번역기', en: 'AskBoss' },
    detail: {
      ko: '원티드 AI Championship · 상사의 말뜻을 풀어 주고 답변 연습을 돕는 서비스 풀스택 개발',
      en: 'Full-stack developer at the Wanted AI Championship · A tool for interpreting a manager’s messages and practicing replies',
    },
    url: 'https://github.com/OverWindow/AskBoss',
  },
  {
    date: '2026.08',
    category: 'project',
    title: { ko: 'PreDate', en: 'PreDate' },
    detail: {
      ko: '경희대 Nexus AI Challenge · 두 사람의 페르소나가 먼저 대화하는 소개팅 앱 풀스택 개발',
      en: 'KHU Nexus AI Challenge · Built the iPhone app and backend for a dating service where users’ personas chat first',
    },
    url: 'https://github.com/OverWindow/2026-khuniv-NIC-team11',
  },
  {
    date: '2026.05',
    category: 'activity',
    title: { ko: 'TE-KHU Conference', en: 'TE-KHU Conference' },
    detail: { ko: '경희대학교 컴퓨터공학과 학술대회 참관', en: 'Attended the KHU Department of Computer Science and Engineering conference' },
  },
  {
    date: '2026.05',
    category: 'certificate',
    title: { ko: 'TOPCIT', en: 'TOPCIT' },
    detail: { ko: '649점', en: '649' },
  },
  {
    date: '2026.04',
    category: 'project',
    title: { ko: 'AI-COACH (아이코)', en: 'AI-COACH' },
    detail: {
      ko: '경희대 세모톤 · 학생별 과제 진행도와 참여율을 보여주는 교수용 대시보드 백엔드 개발',
      en: 'KHU Semothon · Built the backend for a faculty dashboard showing student participation and assignment progress',
    },
    url: 'https://github.com/OverWindow/semothon_13_web',
  },
  {
    date: '2025.12',
    category: 'certificate',
    title: { ko: '케네소 주립대학교 집중 영어 과정 수료', en: 'Kennesaw State University Intensive English Program' },
    detail: { ko: 'High Advanced', en: 'High Advanced certificate' },
  },
  {
    date: '2022.02',
    category: 'certificate',
    title: { ko: 'TOEIC', en: 'TOEIC' },
    detail: { ko: '940점', en: '940' },
    expired: true,
  },
]

const entries: Entry[] = [
  ...projects.map(({ sites, start, description, role }) => ({
    category: 'project' as const,
    date: start,
    end: 'present',
    title: { ko: sites[0].name, en: sites[0].name },
    detail: { ko: role + ' · ' + description.ko, en: role + ' · ' + description.en },
    url: sites[0].url,
  })),
  ...awards.map(entry => ({ ...entry, category: 'award' as const })),
  ...publications.map(entry => ({ ...entry, category: 'activity' as const })),
  ...certifications.map(entry => ({ ...entry, category: 'certificate' as const })),
  ...[...education, ...service].map(({ title, start, end, detail }) => ({
    category: 'activity' as const,
    date: start,
    end,
    title,
    detail,
  })),
  ...milestones,
]

export function timelineByYear(filter: Category | 'all', oldestFirst: boolean) {
  const selected = entries.filter(entry => filter === 'all' || entry.category === filter)
  selected.sort((a, b) => oldestFirst ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date))

  const years = new Map<string, Entry[]>()
  for (const entry of selected) {
    const year = entry.date.slice(0, 4)
    if (!years.has(year)) years.set(year, [])
    years.get(year)!.push(entry)
  }
  return years
}
