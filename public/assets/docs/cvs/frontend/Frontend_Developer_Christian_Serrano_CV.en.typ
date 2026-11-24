#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.typ": education, languages
#import "../_shared/experiences.en.typ": exp-7d, exp-pepsico
#import "../_shared/projects.en.typ": proj-iapex, proj-puntofiel

#cv-start(
  [Frontend Developer | Angular and React],
  "en",
)[
  == Profile
  Frontend developer with experience building production web applications and using Angular and React across web and mobile projects. I focus on responsive interfaces and fast load times. I also have experience with AI-assisted development workflows.

  == Technical Skills
  #multi-line-list(
    single-line-entry([*Frontend & Mobile:*], [Angular, React, TypeScript, React Native, Ionic, TailwindCSS, Performance, Web Vitals, SEO], []),
    single-line-entry([*Backend:*], [Node.js (NestJS, Express), Java (Spring Boot), REST APIs, Supabase], []),
    single-line-entry([*Data & Infrastructure:*], [PostgreSQL, MongoDB, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([*Tools & OS:*], [Git, GitHub, Linux, Figma, Claude Code, OpenCode, MCP, Vercel, Netlify], []),
    single-line-entry([*Familiar with:*], [.NET, Python (FastAPI, Django), SQL Server, MySQL], [])
  )

  == Professional Experience
  #r2c2-entry-list(
    (
      ..exp-7d,
      list-items: (
        [Led the evolution of *7D-Compass* (Angular/Node.js/PostgreSQL), automating payment reconciliation and reducing operational time by *95%*.],
        [Optimized frontend performance (*3.2x* TTI) and strengthened system security using *JWT/Bcrypt* following *OWASP* standards.],
        [Implemented a centralized audit engine to reconcile *\$5.5M USD* in transactions, detecting critical financial discrepancies through validation logic.],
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
      ..proj-iapex([_Angular, React, Ionic, Spring Boot_]),
      list-items: (
        [Built an Angular portal for hospital staff and a React/Ionic interface for families searching for missing patients.],
      ),
    ),
    (
      ..proj-puntofiel([_React Native, Expo, Supabase, TanStack Query, Zustand_]),
      list-items: (
        [Built role-based interfaces for customers to redeem QR rewards and for business owners to manage promotions and staff.],
      ),
    ),
  )

  #education
  #languages
]
