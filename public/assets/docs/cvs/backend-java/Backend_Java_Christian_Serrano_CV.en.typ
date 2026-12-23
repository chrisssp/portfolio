#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.typ": education, languages
#import "../_shared/experiences.en.typ": exp-7d, exp-pepsico
#import "../_shared/projects.en.typ": proj-iapex, proj-puntofiel

#cv-start(
  [Backend Engineer | Java and Spring Boot],
  "en",
)[
  == Profile
  Backend developer focused on Java and Spring Boot, with experience delivering production software. I build APIs that connect applications to data and control access to it. I also have experience with AI-assisted development workflows.

  == Technical Skills
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Backend:]], [Java, Spring Boot, REST APIs, Node.js (NestJS, Express), Supabase], []),
    single-line-entry([#text(weight: "medium")[Frontend & Mobile:]], [Angular, TypeScript, Ionic], []),
    single-line-entry([#text(weight: "medium")[Data & Infrastructure:]], [MongoDB, PostgreSQL, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([#text(weight: "medium")[Tools & OS:]], [Git, GitHub, Linux, Claude Code, OpenCode, MCP], []),
    single-line-entry([#text(weight: "medium")[Familiar with:]], [.NET, Python (FastAPI, Django), SQL Server, MySQL], [])
  )

  == Professional Experience
  #r2c2-entry-list(
    (
      ..exp-7d,
      list-items: (
        [Led the evolution of #text(weight: "medium")[7D-Compass] (Angular/Node.js/PostgreSQL), automating payment reconciliation and reducing operational time by #text(weight: "medium")[95%].],
        [Implemented a centralized audit engine to reconcile #text(weight: "medium")[\$5.5M USD] in transactions, detecting critical financial discrepancies through validation logic.],
        [Strengthened system security using #text(weight: "medium")[JWT/Bcrypt] following #text(weight: "medium")[OWASP] standards and optimized frontend performance (#text(weight: "medium")[3.2x] TTI).],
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
      ..proj-iapex([_Java, Spring Boot, MongoDB_]),
      list-items: (
        [Built the Spring Boot API that manages identity, access control, and data synchronization for a patient identification platform.],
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
