## ADDED Requirements

### Requirement: Presentación comprensible

La home SHALL mostrar un rol profesional estable y una explicación concreta del trabajo en texto visible, con acciones diferenciadas para descargar el CV y proponer un proyecto, en español e inglés.

#### Scenario: Entender el perfil sin interactuar

- **WHEN** una persona abre la home en cualquiera de sus dos idiomas
- **THEN** puede leer el rol y el tipo de trabajo sin esperar una animación ni abrir un tooltip
- **AND** puede distinguir cómo descargar el CV de cómo iniciar una conversación sobre un proyecto

### Requirement: Resúmenes de proyectos con evidencia

Los proyectos destacados de la home SHALL presentar en cada idioma el problema, la aportación y el resultado funcional o medible antes de depender de nombres de tecnologías, conservando el acceso al detalle y a los filtros existentes.

#### Scenario: Leer un caso y profundizar

- **WHEN** una persona consulta los proyectos destacados
- **THEN** puede entender qué se resolvió sin conocer el stack
- **AND** puede consultar la información técnica y abrir la ficha como antes

#### Scenario: Evaluar por experiencia técnica

- **WHEN** una persona utiliza los filtros existentes o un enlace de Experiencia a Proyectos
- **THEN** el filtrado y la navegación hacia el proyecto siguen funcionando

### Requirement: Contacto desde la misma home

La home SHALL ofrecer un camino directo, operable con teclado y en móvil, desde el hero hasta las opciones existentes de correo y LinkedIn, sin requerir un formulario.

#### Scenario: Proponer un proyecto sin especificación

- **WHEN** una persona activa la acción para contar su proyecto
- **THEN** llega a la sección de contacto de su idioma y encuentra cómo abrir o copiar la dirección de correo
- **AND** no necesita tener definida una solución técnica para saber qué contar

#### Scenario: Contacto desde una ficha existente

- **WHEN** una persona visita el detalle de un proyecto
- **THEN** siguen disponibles la variante y las opciones de contacto de esa ficha

### Requirement: Contexto profesional en lenguaje claro

La home SHALL describir cómo trabaja Christian en la apertura de «Sobre mí» y priorizar el logro cuando un texto de Experiencia necesite aclararse, en español e inglés.

#### Scenario: Comprender trayectoria y forma de trabajo

- **WHEN** una persona lee «Sobre mí» y Experiencia
- **THEN** encuentra una descripción concreta de cómo trabaja Christian y puede entender los logros revisados sin leer primero su implementación
- **AND** la cronología, los datos y los enlaces siguen disponibles

### Requirement: Ficha piloto comprensible desde un enlace directo

La ficha de 7D-Compass SHALL presentar el problema y el resultado antes del detalle técnico, en español e inglés.

#### Scenario: Abrir la ficha sin pasar por la home

- **WHEN** una persona abre un enlace directo a 7D-Compass
- **THEN** puede explicar qué problema atendió y qué se logró sin conocer el stack
- **AND** conserva acceso a la evidencia y al contacto de la ficha

### Requirement: Navegación sin contadores y canal de YouTube en el footer

La navegación compartida SHALL omitir los contadores de repositorios y estrellas en escritorio y móvil. El enlace al canal de YouTube de Christian SHALL estar solo en el footer del sitio.

#### Scenario: Navegar y encontrar el canal

- **WHEN** una persona visita el sitio en cualquiera de sus idiomas
- **THEN** la barra y el menú móvil no muestran contadores de GitHub
- **AND** el hero y el menú móvil no enlazan al canal, que sigue accesible en el footer
- **AND** los enlaces a vídeos de proyectos siguen disponibles
