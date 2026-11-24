#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.typ": education, languages
#import "../_shared/experiences.en.typ": exp-7d, exp-pepsico
#import "../_shared/projects.en.typ": proj-dabetai, proj-puntofiel

#cv-start(
  [Backend Engineer | Node.js and TypeScript],
  "en",
)[
  == Profile
  Backend engineer with experience building production software with Node.js and TypeScript. I develop APIs and validation logic to automate workflows and keep data consistent. I also have experience with AI-assisted development workflows.

  == Technical Skills
  #multi-line-list(
    single-line-entry([*Backend:*], [Node.js (NestJS, Express), TypeScript, REST APIs, Java (Spring Boot), Supabase], []),
    single-line-entry([*Frontend & Mobile:*], [Angular, React Native], []),
    single-line-entry([*Data & Infrastructure:*], [PostgreSQL, MongoDB, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([*Tools & OS:*], [Git, GitHub, Linux, Claude Code, OpenCode, MCP], []),
    single-line-entry([*Familiar with:*], [.NET, Python (FastAPI, Django), SQL Server, MySQL], [])
  )

  == Professional Experience
  #r2c2-entry-list(
    (
      ..exp-7d,
      list-items: (
        [Led the evolution of *7D-Compass* (Node.js/PostgreSQL/Angular), automating payment reconciliation and reducing operational time by *95%*.],
        [Implemented a centralized audit engine to reconcile *\$5.5M USD* in transactions, detecting critical financial discrepancies through validation logic.],
        [Strengthened system security using *JWT/Bcrypt* following *OWASP* standards and optimized frontend performance (*3.2x* TTI).],
      )
    ),
    (
      ..exp-pepsico,
      list-items: (
        [Built *Master Template Rutas Power App* (Angular/MongoDB), replacing Excel workflows and cutting processing time by *70%*.],
        [Automated processing for more than *100k records*.],
      )
    )
  )

  == Featured Projects
  #r2c2-entry-list(
    (
      ..proj-dabetai([_Node.js, NestJS, PostgreSQL_]),
      list-items: (
        [Built the NestJS REST API handling authentication, patient management, and clinical data integration across the platform.],
      ),
    ),
    (
      ..proj-puntofiel([_Supabase, PostgreSQL, React Native_]),
      list-items: (
        [Implemented PostgreSQL row-level security (RLS) in a loyalty app with QR-based rewards and coupons for local businesses.],
      ),
    ),
  )

  #education
  #languages
]
