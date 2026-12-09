## Context

`app/[lang]/page.tsx` compone Hero → Experiencia → Proyectos → CTA → Sobre mí. `Hero.tsx` alterna títulos, muestra métricas y expone la descripción en el tooltip de la foto. `Projects.tsx` inicia en Destacados y permite filtrar por tecnología y enfoque. `CTA.tsx` prioriza LinkedIn, ofrece correo y también admite variantes para fichas de proyectos.

## Decisions

1. **Hero: función y valor primero.** Usar un rol fijo que conserve «Ingeniero de software» y una frase visible, antes de las métricas, que describa ejemplos de trabajo sin convertir el hero en una oferta de nicho. Borrador ES: «Creo aplicaciones web y móviles y automatizo tareas repetitivas, como revisar pagos o procesar registros». Adaptar al inglés de forma natural. Quitar la rotación del rol en este punto; conservar los datos de trayectoria sin hacerlos competir con el mensaje principal. Dejar «Descargar CV» como acción principal y «Cuéntame tu proyecto» como secundaria visible; redes como enlaces de apoyo, no como otros botones principales.
2. **Proyectos: utilidad primero; evidencia técnica a un paso.** Revisar los resúmenes de los destacados actuales en ambos idiomas: qué problema había, qué aportó Christian y qué quedó resuelto. Ejemplo de enfoque para 7D-Compass: «El equipo revisaba pagos a mano. Ayudé a automatizar esa revisión». Si no hay métricas verificables y publicables, usar el resultado funcional; distinguir prototipo, concurso y trabajo desplegado cuando proceda. Acotar el nuevo resumen a la tarjeta de inicio. Mantener destacados, filtros, tecnologías visibles, fichas y vínculos existentes, incluidos los de Experiencia.
3. **Contacto: un siguiente paso sin pedir un brief.** La acción del hero enlaza con la sección de contacto de la misma página (`#contact`). Allí, texto propuesto: «Cuéntame qué quieres resolver, aunque todavía no sepas qué necesitas construir». Dar prioridad al correo (abrir o copiar dirección) y conservar LinkedIn para oportunidades laborales. Limitar la prioridad, el texto y el ancla nuevos a la home; mantener el CTA de cada ficha. No prometer disponibilidad ni plazos de respuesta sin confirmar.
4. **Sobre mí y Experiencia: editar donde ayude al lector.** Cambiar solo la apertura de «Sobre mí» para contar cómo empieza a trabajar Christian. Revisar los textos de Experiencia y, cuando un logro quede enterrado en jerga, empezar por el logro y dejar la explicación técnica después. Conservar formación, fotos, cronología, evidencias y enlaces.
5. **Ficha piloto: 7D-Compass.** La ficha también puede ser el primer contacto desde un enlace directo. Darle dos frases iniciales en ES/EN que expliquen el problema y el resultado, antes de la explicación técnica. Conservar la evidencia y validar la apertura antes de extenderla a más fichas.
6. **Navegación más limpia.** Quitar `GitHubStats` del `Header` tanto en escritorio como en el menú móvil, incluida la carga de estadísticas asociada. Retirar el enlace al canal de YouTube del hero y del menú móvil, donde también aparece; el footer conserva el enlace existente. Los enlaces de GitHub, los controles del menú y los vídeos de proyectos siguen disponibles.

## Límites verificados en el código

- **Límite de Proyectos:** `ProjectCard` muestra `project.description`, pero la ficha lo usa también para sus metadatos y vistas previas al compartir. Mantener ese campo intacto; añadir un resumen localizado opcional para las tarjetas de inicio, con fallback a `description`. Limitar el cambio de texto visible de la ficha a `fullDescription` de 7D-Compass tras comprobar sus consumidores. Conservar IDs y anclas `#project-*` y `#exp-*`.
- **Límite de Contacto:** cambiar solo cómo la portada utiliza `CTA`. Mantener `SmartEmailButton`, las funciones de contacto del menú y `ChatWidgetWrapper` (el chat se monta desde `app/[lang]/layout.tsx`), así como el CTA que ya usan las fichas.
- **Apertura de «Sobre mí»:** reemplazar `p1` de `i18n/modules/about.ts` en ES/EN. Borrador: «Antes de proponer una solución, me gusta entender qué parte del trabajo te quita más tiempo». Confirmar que la frase representa a Christian.

## Trade-offs

- Dos llamadas a la acción bastan por ahora: dividir la home por público duplicaría decisiones y mantenimiento sin una oferta independiente definida.
- La claridad no se mide quitando tecnologías: el resumen debe funcionar sin ellas y la evidencia técnica debe seguir fácil de encontrar.
- Dejar `/servicios` para otra conversación, después de revisar esta versión; no preparar infraestructura ni duplicar contenido.
