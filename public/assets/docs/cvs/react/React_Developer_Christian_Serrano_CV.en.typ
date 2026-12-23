#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.typ": education, languages
#import "../_shared/experiences.en.typ": exp-7d, exp-pepsico
#import "../_shared/projects.en.typ": proj-puntofiel, proj-iapex

#cv-start(
  [React Developer | Frontend and Mobile Engineer],
  "en",
)[
  == Profile
  Developer building web and mobile interfaces with React and React Native. I design screens that are clear and easy to use. I also have experience with AI-assisted development workflows.

  == Technical Skills
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Frontend & Mobile:]], [React, React Native, TypeScript, Expo, Ionic, TailwindCSS, TanStack Query, Zustand, Performance, Web Vitals], []),
    single-line-entry([#text(weight: "medium")[Backend:]], [Node.js (NestJS, Express), REST APIs, Supabase], []),
    single-line-entry([#text(weight: "medium")[Data & Infrastructure:]], [PostgreSQL, MongoDB, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([#text(weight: "medium")[Tools & OS:]], [Git, GitHub, Linux, Figma, Claude Code, OpenCode, MCP, Vercel, Netlify], []),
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
      ..proj-puntofiel([_React Native, Expo, TanStack Query, Zustand, Supabase_]),
      list-items: (
        [Built role-based React Native screens for customer rewards and business admin using TanStack Query and Zustand.],
      ),
    ),
    (
      ..proj-iapex([_React, Ionic, TailwindCSS, Spring Boot_]),
      list-items: (
        [Built a React/Ionic interface for families to submit descriptions and view potential patient matches ranked by similarity.],
      ),
    ),
  )

  #education
  #languages
]
