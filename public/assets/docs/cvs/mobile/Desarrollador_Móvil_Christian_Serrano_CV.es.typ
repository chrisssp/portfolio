#import "../_shared/template.typ": cv-start, r2c2-entry-list, multi-line-list, single-line-entry
#import "../_shared/sections.es.typ": education, languages
#import "../_shared/experiences.es.typ": exp-7d, exp-pepsico
#import "../_shared/projects.es.typ": proj-dabetai, proj-puntofiel

#cv-start(
  [Desarrollador Móvil | React Native y Expo],
  "es",
)[
  == Perfil
  Desarrollador de software que crea aplicaciones móviles multiplataforma con React Native y Expo. Integro interfaces móviles con servicios backend para facilitar tareas cotidianas. También tengo experiencia en flujos de desarrollo asistidos por IA.

  == Habilidades técnicas
  #multi-line-list(
    single-line-entry([#text(weight: "medium")[Frontend y móvil:]], [React Native, Expo, TypeScript, React, Ionic, TanStack Query, Zustand], []),
    single-line-entry([#text(weight: "medium")[Backend:]], [Node.js (NestJS, Express), APIs REST, Supabase], []),
    single-line-entry([#text(weight: "medium")[Datos e infraestructura:]], [PostgreSQL, MongoDB, Docker, Docker Compose, CI/CD, GitHub Actions], []),
    single-line-entry([#text(weight: "medium")[Herramientas y OS:]], [Git, GitHub, Linux, Figma, Claude Code, OpenCode, MCP], []),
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
      ..proj-dabetai([_React Native, Expo, NestJS, Wearables_]),
      list-items: (
        [Desarrollé una app móvil para que los pacientes registren glucosa y comidas y sincronicen datos biométricos de wearables en tiempo real.],
      ),
    ),
    (
      ..proj-puntofiel([_React Native, Expo, Supabase, TanStack Query, Zustand_]),
      list-items: (
        [Desarrollé flujos móviles para acumular puntos escaneando códigos QR y canjear recompensas, con herramientas separadas para los dueños de negocios.],
      ),
    ),
  )

  #education
  #languages
]
