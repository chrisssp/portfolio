#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.typ": education, languages
#import "../_shared/experiences.en.typ": exp-7d, exp-pepsico
#import "../_shared/projects.en.typ": proj-iapex, proj-dabetai, proj-puntofiel

#cv-start(
  [Software Engineer | Full-Stack and Mobile Developer],
  "en",
)[
  == Profile
  Full-stack software engineer designing and building production web and mobile apps to automate processes and improve performance. I also have experience with AI-assisted development workflows.

  == Technical Skills
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Frontend & Mobile:]], [React, React Native, Angular, Ionic, TypeScript, TailwindCSS, Performance, Web Vitals, SEO], []),
    single-line-entry([#text(weight: "medium")[Backend:]], [Node.js (NestJS, Express), Java (Spring Boot), REST APIs, Supabase], []),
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
        [Implemented a centralized audit engine to reconcile #text(weight: "medium")[\$5.5M USD] in transactions, detecting critical financial discrepancies through validation logic.],
        [Optimized frontend performance (#text(weight: "medium")[3.2x] TTI) and strengthened system security using #text(weight: "medium")[JWT/Bcrypt] following #text(weight: "medium")[OWASP] standards.],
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
      ..proj-iapex([_Angular, Ionic, Spring Boot, Django, PostgreSQL, AI_]),
      list-items: (
        [Implemented an engine combining facial recognition and text matching to locate missing patients in healthcare facilities.],
      ),
    ),
    (
      ..proj-dabetai([_React Native, NestJS, Expo, Python, Wearables_]),
      list-items: (
        [Developed algorithms to predict nephropathy and retinopathy risk in real time for a diabetes platform that integrates wearables.],
      )
    ),
    (
      ..proj-puntofiel([_React Native, Expo, Supabase, TanStack Query, Zustand_]),
      list-items: (
        [Implemented PostgreSQL row-level security (RLS) in a loyalty app with QR-based rewards and coupons for local businesses.],
      )
    )
  )

  #education
  #languages
]
