// ALL THE TEXT ON YOUR WEBSITE LIVES HERE.
// Edit the words between the quotes, save, and the page updates.

export const profile = {
  name: 'Saswat Kumar Adibhatia',
  roles: ['backend APIs', 'network automation tools', 'tests that catch bugs early'],
  kicker: 'Software engineering · API development · Network automation',
  lead: 'Final-year CSE student at SRM and QA intern at WhatBytes. I build software and test it thoroughly.',
  email: 'saaswatkumaradibhatia@gmail.com',
  phone: '', // left empty so no number is shown
  linkedin: 'https://linkedin.com/in/saswat-kumar-adibhatia-425854457',
  github: 'https://github.com/kinglo2005',
  resume: '', // put resume.pdf in a folder called public, then set this to './resume.pdf'
}

export const about = {
  title: 'A backend engineer who thinks like a tester',
  paragraphs: [
    "I'm a final-year B.Tech student in Computer Science (Computer Networks) at SRM Institute of Science and Technology. I like building the part of software that other people rely on: the API, the database and the checks that tell you it still works.",
    'Since November 2026 I have been a QA intern at WhatBytes, where I find and document defects so developers can fix them quickly. My own projects use the same habits: features ship with tests.',
  ],
  facts: [
    ['degree', 'B.Tech CSE, Computer Networks'],
    ['college', 'SRM, Kattankulathur'],
    ['cgpa', '8.12 / 10'],
    ['graduating', '2027'],
    ['looking for', 'Software engineer or API developer roles'],
  ],
  offers: [
    ['APIs that are easy to test', 'FastAPI services with clear routes, a real database behind them and pytest coverage from the start.'],
    ['Bug reports developers can use', 'Every defect has a severity, reproduction steps, expected against actual results and visual evidence.'],
    ['Network automation', 'Tools that read, compare and deploy device configuration, and watch live traffic for attacks.'],
  ],
}

export const filters = ['All', 'Backend and API', 'Networking and security', 'Testing']

export const projects = [
  {
    title: 'Intent-Based Network Controller',
    subtitle: 'DNAC Compliance Drainer',
    featured: true,
    categories: ['Backend and API', 'Networking and security', 'Testing'],
    plain:
      'Network devices slowly drift away from how they were meant to be set up. This tool keeps a record of what each device should look like, checks what it is really running, and shows exactly which lines differ. When it pushes a fix, it saves the old setup first and puts it back if anything fails.',
    technical: [
      ['Config diff', 'SHA-256 hashes of desired and live config, with a unified diff capped at 120 lines'],
      ['API', '18 REST endpoints across 9 route modules, 12 PostgreSQL tables'],
      ['Dashboard', '9 JavaScript pages covering inventory, compliance, topology, telemetry, policies, deployment and audit'],
      ['Safe deploys', 'config snapshot before every deployment, rollback on failure'],
      ['Testing', 'pytest for the end-to-end flow and viewer RBAC, plus Postman checks against Cisco DevNet Sandbox APIs'],
      ['Delivery', 'two-service Docker Compose stack, Jinja2 templates with Juniper and Cisco branches'],
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'Postman', 'JavaScript'],
    demo: 'https://intent-network-controller.vercel.app/',
    link: 'https://github.com/kinglo2005/Intent-Based-Network-Controller',
  },
  {
    title: 'Network Intrusion Detection and Traffic Analyzer',
    categories: ['Backend and API', 'Networking and security', 'Testing'],
    plain:
      'It watches network traffic as it happens, sorts it by type and raises an alert when it sees an attack pattern. It stores only details about each packet, never what was inside it, and sends one alert per burst instead of hundreds.',
    technical: [
      ['Capture', 'Scapy classifies TCP, UDP, ICMP and ICMPv6; metadata only, in 2 SQLite tables'],
      ['Detection', 'ICMP flood, port scan and multi-source DDoS in sliding windows, each with its own threshold and cooldown'],
      ['API and UI', '15 FastAPI endpoints and a 4-view Chart.js dashboard'],
      ['Testing', '22 pytest tests across detection, capture and the API'],
    ],
    tags: ['Python', 'FastAPI', 'Scapy', 'SQLite', 'Chart.js'],
    link: 'https://github.com/kinglo2005/network-intrusion-analyzer',
  },
]

export const timeline = [
  {
    when: 'Nov 2026 – present',
    title: 'Quality Assurance Intern',
    org: 'WhatBytes · Remote',
    points: [
      'Logs at least 8 defects per UAT cycle, each with a severity rating, so the team can triage by impact.',
      'Writes each defect with reproduction steps, expected against actual results and visual evidence, so a developer can reproduce it without follow-up questions.',
      'Tests new features manually against product requirements and flags usability issues and inconsistencies before release.',
    ],
  },
  {
    when: 'Feb 2024 – May 2025',
    title: 'Web Development Member',
    org: 'Qwiklabs Developer Club',
    points: ['Worked with a team on web projects: debugging, testing, technical documentation and development.'],
  },
  {
    when: '2023 – 2027 (expected)',
    title: 'B.Tech, Computer Science and Engineering',
    org: 'SRM Institute of Science and Technology · Computer Networks · CGPA 8.12/10',
    points: ['Coursework: Data Structures, Operating Systems, Database Systems, Computer Networks.'],
  },
]

// Add one block per LinkedIn post. Leave the list empty [] to hide the section.
export const posts = [
  {
    date: 'Placeholder · date',
    title: 'Your LinkedIn post title goes here',
    excerpt: 'A two or three line excerpt of the post will appear here, written so a reader who is not a developer can follow it.',
    link: profile.linkedin,
  },
]

export const skills = {
  Programming: ['Python', 'JavaScript', 'C', 'HTML/CSS'],
  'Backend and databases': ['FastAPI', 'REST APIs', 'SQLAlchemy', 'PostgreSQL', 'SQLite', 'asyncio'],
  'Software testing': ['Manual testing', 'Functional testing', 'Postman', 'pytest', 'Test case design', 'Bug reporting', 'Defect tracking'],
  'DevOps and tools': ['Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Linux', 'Jinja2'],
  'Networking and security': ['TCP/IP', 'Network automation', 'Network security', 'Scapy', 'Wireshark', 'Cisco DNAC'],
}
