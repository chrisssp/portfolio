#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.typ": education, languages
#import "../_shared/experiences.en.typ": exp-7d, exp-pepsico
#import "../_shared/projects.en.typ": proj-iapex, proj-dabetai, proj-puntofiel

#cv-start(
  [Backend Developer | Java (Spring Boot) and Node.js],
  "en",
)[
  == Profile
  Software engineer focused on backend development with Java, Spring Boot, and Node.js. I build APIs and data integrations that support web and mobile apps and automate business processes. I also have experience with AI-assisted development workflows.

  == Technical Skills
  #multi-line-list(
    single-line-entry([*Backend:*], [Java (Spring Boot), Node.js (NestJS, Express), REST APIs, Supabase], []),
    single-line-entry([*Frontend & Mobile:*], [TypeScript, Angular, React, React Native], []),
    single-line-entry([*Data & Infrastructure:*], [PostgreSQL, MongoDB, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([*Tools & OS:*], [Git, GitHub, Linux, Claude Code, OpenCode, MCP], []),
    single-line-entry([*Familiar with:*], [.NET, Python (FastAPI, Django), SQL Server, MySQL], [])
  )

  == Professional Experience
  #r2c2-entry-list(
    (
      ..exp-7d,
      list-items: (
        [Led the evolution of *7D-Compass* (Angular/Node.js/PostgreSQL), automating payment reconciliation and reducing operational time by *95%*.],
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
      ..proj-iapex([_Java, Spring Boot, MongoDB, Django_]),
      list-items: (
        [Built a Spring Boot API that connects the patient-matching engine with the hospital portal and the mobile client.],
      ),
    ),
    (
      ..proj-dabetai([_NestJS, PostgreSQL, React Native_]),
      list-items: (
        [Built a REST API with NestJS for authentication, patient management, and clinical data integration.],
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
