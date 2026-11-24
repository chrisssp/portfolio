#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.typ": education, languages
#import "../_shared/experiences.en.typ": exp-7d, exp-pepsico
#import "../_shared/projects.en.typ": proj-iapex, proj-dabetai

#cv-start(
  [Angular Developer | Frontend Engineer],
  "en",
)[
  == Profile
  Frontend engineer with experience building production web applications in Angular and TypeScript. I build interfaces that simplify business workflows and improve performance. I also have experience with AI-assisted development workflows.

  == Technical Skills
  #multi-line-list(
    single-line-entry([*Frontend & Mobile:*], [Angular, TypeScript, Ionic, TailwindCSS, Performance, Web Vitals, SEO], []),
    single-line-entry([*Backend:*], [Node.js (NestJS, Express), Java (Spring Boot), REST APIs], []),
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
        [Optimized Angular frontend performance (*3.2x* TTI) and strengthened system security using *JWT/Bcrypt* following *OWASP* standards.],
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
      ..proj-iapex([_Angular, Ionic, Spring Boot, Django_]),
      list-items: (
        [Built an Angular portal for healthcare staff to register unidentified patients with physical descriptions and photos.],
      ),
    ),
    (
      ..proj-dabetai([_Angular, TailwindCSS, NestJS_]),
      list-items: (
        [Built an Angular dashboard for clinicians to monitor patient data from wearables.],
      ),
    ),
  )

  #education
  #languages
]
