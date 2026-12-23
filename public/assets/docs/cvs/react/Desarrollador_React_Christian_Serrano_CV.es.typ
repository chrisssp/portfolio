#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.es.typ": education, languages
#import "../_shared/experiences.es.typ": exp-7d, exp-pepsico
#import "../_shared/projects.es.typ": proj-puntofiel, proj-iapex

#cv-start(
  [Desarrollador React | Frontend y Móvil],
  "es",
)[
  == Perfil
  Desarrollador de interfaces web y móviles con React y React Native. Diseño pantallas claras y fáciles de usar. También tengo experiencia en flujos de desarrollo asistidos por IA.

  == Habilidades técnicas
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Frontend y móvil:]], [React, React Native, TypeScript, Expo, Ionic, TailwindCSS, TanStack Query, Zustand, Performance, Web Vitals], []),
    single-line-entry([#text(weight: "medium")[Backend:]], [Node.js (NestJS, Express), APIs REST, Supabase], []),
    single-line-entry([#text(weight: "medium")[Datos e infraestructura:]], [PostgreSQL, MongoDB, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([#text(weight: "medium")[Herramientas y OS:]], [Git, GitHub, Linux, Figma, Claude Code, OpenCode, MCP, Vercel, Netlify], []),
    single-line-entry([#text(weight: "medium")[Familiarizado con:]], [.NET, Python (FastAPI, Django), SQL Server, MySQL], [])
  )

  == Experiencia profesional
  #r2c2-entry-list(
    (
      ..exp-7d,
      list-items: (
        [Lideré la evolución de #text(weight: "medium")[7D-Compass] (Angular/Node.js/PostgreSQL) automatizando la conciliación de pagos y reduciendo el tiempo operativo en un #text(weight: "medium")[95%].],
        [Optimicé el rendimiento del frontend (#text(weight: "medium")[3.2x] TTI) y fortalecí la seguridad del sistema mediante #text(weight: "medium")[JWT/Bcrypt] siguiendo estándares #text(weight: "medium")[OWASP].],
        [Implementé un motor de auditoría centralizado para conciliar #text(weight: "medium")[\$5.5M USD] en transacciones, detectando discrepancias financieras críticas mediante lógica de validación.],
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
      ..proj-puntofiel([_React Native, Expo, TanStack Query, Zustand, Supabase_]),
      list-items: (
        [Desarrollé pantallas por rol en React Native para recompensas y administración de negocios con TanStack Query y Zustand.],
      ),
    ),
    (
      ..proj-iapex([_React, Ionic, TailwindCSS, Spring Boot_]),
      list-items: (
        [Desarrollé una interfaz en React e Ionic para que las familias envíen descripciones y consulten coincidencias de pacientes ordenadas por similitud.],
      ),
    ),
  )

  #education
  #languages
]
