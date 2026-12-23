#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.es.typ": education, languages
#import "../_shared/experiences.es.typ": exp-7d, exp-pepsico
#import "../_shared/projects.es.typ": proj-iapex, proj-dabetai, proj-puntofiel

#cv-start(
  [Desarrollador Backend | Java (Spring Boot) y Node.js],
  "es",
)[
  == Perfil
  Ingeniero de software enfocado en desarrollo backend con Java, Spring Boot y Node.js. Desarrollo APIs e integraciones de datos para aplicaciones web y móviles y automatizo procesos de negocio. También tengo experiencia en flujos de desarrollo asistidos por IA.

  == Habilidades técnicas
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Backend:]], [Java (Spring Boot), Node.js (NestJS, Express), APIs REST, Supabase], []),
    single-line-entry([#text(weight: "medium")[Frontend y móvil:]], [TypeScript, Angular, React, React Native], []),
    single-line-entry([#text(weight: "medium")[Datos e infraestructura:]], [PostgreSQL, MongoDB, Docker, Docker Compose, CI/CD, GitHub Actions], []),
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
      ..proj-iapex([_Java, Spring Boot, MongoDB, Django_]),
      list-items: (
        [Desarrollé una API con Spring Boot que conecta el motor de identificación de pacientes con el portal hospitalario y la app móvil.],
      ),
    ),
    (
      ..proj-dabetai([_NestJS, PostgreSQL, React Native_]),
      list-items: (
        [Desarrollé una API REST con NestJS para autenticación, gestión de pacientes e integración de datos clínicos.],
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
