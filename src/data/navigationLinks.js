export const HEADER_MENU_GROUPS = [
  {
    id: 'govt',
    title: 'Government Exams',
    links: [
      { label: 'All Government Exams', to: '/?cat=govt' },
      { label: 'KEA / KPSC FDA, SDA & PDO', to: '/?q=KEA FDA SDA' },
      { label: 'SBI PO & IBPS Prelims (1 Hr)', to: '/?q=SBI PO' },
      { label: 'RRB NTPC & Station Master (2 Hrs)', to: '/?q=RRB' },
      { label: 'SSC CGL & UPSC Civil Services', to: '/?q=SSC CGL' },
    ],
  },
  {
    id: 'tech',
    title: 'Companies & Tech Prep',
    links: [
      { label: 'Company Placement Tests', to: '/?cat=placement' },
      { label: 'Google & Microsoft SDE Exams', to: '/?q=Google' },
      { label: 'TCS NQT, Infosys & Robosoft', to: '/?q=TCS' },
      { label: 'DSA & Live Keyboard Coding', to: '/exam/dsa-sql-coding-mcq/instructions' },
      { label: 'Aptitude & Reasoning Sprint', to: '/exam/aptitude-reasoning-sprint/instructions' },
    ],
  },
  {
    id: 'interviews',
    title: 'Company Interviews (Q&A)',
    links: [
      { label: 'All 255 Company Interviews', to: '/interviews' },
      { label: 'Google, Amazon & Meta Rounds', to: '/interviews?company=google' },
      { label: 'TCS, Infosys & Wipro HR + Tech', to: '/interviews?company=tcs' },
      { label: 'Robosoft, Winman & Zoho Prep', to: '/interviews?company=robosoft-technologies' },
      { label: 'HR Questions & Replies Guide', to: '/interviews?round=hr' },
    ],
  },
  {
    id: 'learn',
    title: 'Video & Coding Lab',
    links: [
      { label: 'Interactive Coding Lab (IDE)', to: '/learn?tab=coding' },
      { label: '9-Language Beginner Basics', to: '/learn?tab=coding&sub=foundations' },
      { label: 'Logic Playbook (Which & Why?)', to: '/learn?tab=coding&sub=playbook' },
      { label: 'YouTube Exam Playlist Hub', to: '/learn?tab=videos' },
      { label: 'KEA / KPSC Kannada Channels', to: '/learn?tab=videos&cat=kea-kpsc' },
    ],
  },
];

export const FOOTER_QUICK_COLUMNS = HEADER_MENU_GROUPS;
