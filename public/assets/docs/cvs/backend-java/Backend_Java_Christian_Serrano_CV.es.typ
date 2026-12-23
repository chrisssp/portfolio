#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.es.typ": education, languages
#import "../_shared/experiences.es.typ": exp-7d, exp-pepsico
#import "../_shared/projects.es.typ": proj-iapex, proj-puntofiel

#cv-start(
  [Ingeniero Backend | Java y Spring Boot],
  "es",
)[
  == Perfil
  Desarrollador backend enfocado en Java y Spring Boot, con experiencia entregando software en producción. Desarrollo APIs que conectan aplicaciones con sus datos y controlan el acceso a ellos. También tengo experiencia en flujos de desarrollo asistidos por IA.

  == Habilidades técnicas
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Backend:]], [Java, Spring Boot, APIs REST, Node.js (NestJS, Express), Supabase], []),
    single-line-entry([#text(weight: "medium")[Frontend y móvil:]], [Angular, TypeScript, Ionic], []),
    single-line-entry([#text(weight: "medium")[Datos e infraestructura:]], [MongoDB, PostgreSQL, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([#text(weight: "medium")[Herramientas y OS:]], [Git, GitHub, Linux, Claude Code, OpenCode, MCP], []),
    single-line-entry([#text(weight: "medium")[Familiarizado con:]], [.NET, Python (FastAPI, Django), SQL Server, MySQL], [])
  )

  == Experiencia profesional
  #r2c2-entry-list(
    (
      ..exp-7d,
      list-items: (
        [Lideré la evolución de #text(weight: "medium")[7D-Compass] (Angular/Node.js/PostgreSQL) automatizando la conciliación de pagos y reduciendo el tiempo operativo en un #text(weight: "medium")[95%].],
        [Implementé un motor de auditoría centralizado para conciliar #text(weight: "medium")[\$5.5M USD] en transacciones, detectando discrepancias financieras críticas mediante lógica de validación.],
        [Fortalecí la seguridad con #text(weight: "medium")[JWT/Bcrypt] siguiendo estándares #text(weight: "medium")[OWASP] y optimicé el rendimiento del frontend (#text(weight: "medium")[3.2x] TTI).],
      )
    ),
    (
      ..exp-pepsico,
      list-items: (
        [Desarrollé #text(weight: "medium")[Master Template Rutas Power App] (Angular/MongoDB), que reemplazó flujos en Excel y redujo el tiempo de procesamiento en un #text(weight: "medium")[70%].],
        [Automaticé el procesamiento de más de #text(weight: "medium")[100k registros].],
      )
    )
  )

  == Proyectos destacados
  #r2c2-entry-list(
    (
      ..proj-iapex([_Java, Spring Boot, MongoDB_]),
      list-items: (
        [Desarrollé la API en Spring Boot que gestiona la identidad, el control de acceso y la sincronización de datos para una plataforma de identificación de pacientes.],
      ),
    ),
    (
      ..proj-puntofiel([_Supabase, PostgreSQL, React Native_]),
      list-items: (
        [Implementé seguridad por fila (RLS) de PostgreSQL en una app de fidelización para negocios locales con recompensas y cupones por QR.],
      ),
    ),
  )

  #education
  #languages
]
