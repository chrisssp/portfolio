#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.es.typ": education, languages
#import "../_shared/experiences.es.typ": exp-7d, exp-pepsico
#import "../_shared/projects.es.typ": proj-iapex, proj-puntofiel

#cv-start(
  [Desarrollador Frontend | Angular y React],
  "es",
)[
  == Perfil
  Desarrollador frontend con experiencia en aplicaciones web en producción y proyectos web y móviles con Angular y React. Me enfoco en interfaces adaptables y tiempos de carga cortos. También tengo experiencia en flujos de desarrollo asistidos por IA.

  == Habilidades técnicas
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Frontend y móvil:]], [Angular, React, TypeScript, React Native, Ionic, TailwindCSS, Performance, Web Vitals, SEO], []),
    single-line-entry([#text(weight: "medium")[Backend:]], [Node.js (NestJS, Express), Java (Spring Boot), APIs REST, Supabase], []),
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
      ..proj-iapex([_Angular, React, Ionic, Spring Boot_]),
      list-items: (
        [Desarrollé un portal en Angular para el personal hospitalario y una interfaz en React e Ionic para familias que buscan a pacientes extraviados.],
      ),
    ),
    (
      ..proj-puntofiel([_React Native, Expo, Supabase, TanStack Query, Zustand_]),
      list-items: (
        [Desarrollé interfaces por rol para que los clientes canjeen recompensas por QR y los dueños administren promociones y personal.],
      ),
    ),
  )

  #education
  #languages
]
