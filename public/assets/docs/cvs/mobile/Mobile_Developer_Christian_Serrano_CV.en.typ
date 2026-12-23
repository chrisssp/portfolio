#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.typ": education, languages
#import "../_shared/experiences.en.typ": exp-7d, exp-pepsico
#import "../_shared/projects.en.typ": proj-dabetai, proj-puntofiel

#cv-start(
  [Mobile Developer | React Native and Expo],
  "en",
)[
  == Profile
  Software developer building cross-platform mobile apps with React Native and Expo. I connect mobile interfaces to backend services to make everyday tasks easier. I also have experience with AI-assisted development workflows.

  == Technical Skills
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Frontend & Mobile:]], [React Native, Expo, TypeScript, React, Ionic, TanStack Query, Zustand], []),
    single-line-entry([#text(weight: "medium")[Backend:]], [Node.js (NestJS, Express), REST APIs, Supabase], []),
    single-line-entry([#text(weight: "medium")[Data & Infrastructure:]], [PostgreSQL, MongoDB, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([#text(weight: "medium")[Tools & OS:]], [Git, GitHub, Linux, Figma, Claude Code, OpenCode, MCP], []),
    single-line-entry([#text(weight: "medium")[Familiar with:]], [.NET, Python (FastAPI, Django), SQL Server, MySQL], [])
  )

  == Professional Experience
  #r2c2-entry-list(
    (
      ..exp-7d,
      list-items: (
        [Led the evolution of #text(weight: "medium")[7D-Compass] (Angular/Node.js/PostgreSQL), automating payment reconciliation and reducing operational time by #text(weight: "medium")[95%].],
        [Optimized frontend performance (#text(weight: "medium")[3.2x] TTI) and strengthened system security using #text(weight: "medium")[JWT/Bcrypt] following #text(weight: "medium")[OWASP] standards.],
        [Implemented a centralized audit engine to reconcile #text(weight: "medium")[\$5.5M USD] in transactions, detecting critical financial discrepancies through validation logic.],
      )
    ),
    (
      ..exp-pepsico,
      list-items: (
        [Built #text(weight: "medium")[Master Template Rutas Power App] (Angular/MongoDB), replacing Excel workflows and cutting processing time by #text(weight: "medium")[70%].],
        [Automated processing for more than #text(weight: "medium")[100k records].],
      )
    )
  )

  == Featured Projects
  #r2c2-entry-list(
    (
      ..proj-dabetai([_React Native, Expo, NestJS, Wearables_]),
      list-items: (
        [Built a mobile app for patients to log glucose and meals and synchronize biometric data from wearables in real time.],
      ),
    ),
    (
      ..proj-puntofiel([_React Native, Expo, Supabase, TanStack Query, Zustand_]),
      list-items: (
        [Built mobile flows for customers to earn points by scanning QR codes and redeem rewards, with separate tools for business owners.],
      ),
    ),
  )

  #education
  #languages
]
