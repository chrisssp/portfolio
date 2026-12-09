## 1. Presentación y contenido

- [x] 1.1 Redactar y aplicar el rol fijo y la descripción visible ES/EN en `Hero.tsx` y el diccionario; ordenar acciones CV/proyecto y dejar GitHub y LinkedIn como enlaces de apoyo.
- [x] 1.2 Revisar todos los destacados actuales y redactar resúmenes ES/EN; contrastar tipo de trabajo, contribución y resultados. Mostrar el resumen solo en la tarjeta de inicio y conservar `project.description` para los metadatos y como fallback.
- [x] 1.3 Reescribir la apertura de «Sobre mí» en ES/EN para mostrar cómo trabaja Christian; conservar el resto.
- [x] 1.4 Revisar los textos de Experiencia en ES/EN y adelantar el logro donde quede oculto por jerga; conservar cronología, datos, tecnologías y enlaces.
- [x] 1.5 Añadir una apertura de dos frases a la ficha de 7D-Compass en ES/EN, con problema y resultado comprobable; conservar el detalle técnico, los metadatos y el CTA. Verificar que funciona al llegar por enlace directo.
- [x] 1.6 Retirar `GitHubStats` del `Header` de escritorio y móvil, limpiando los recursos que queden sin consumidores. Retirar el enlace al canal de YouTube del hero y menú móvil; verificar que funciona en el footer y que no se retiran vídeos de proyectos.

## 2. Recorrido de contacto

- [x] 2.1 Conectar el hero con un ancla de contacto de la home. Adaptar título, descripción y prioridad del correo/LinkedIn solo en ese contexto, reutilizando los canales existentes.
- [x] 2.2 Verificar que el CV conserva su PDF por idioma, que abrir/copiar correo y LinkedIn funcionan y que las fichas conservan sus CTA y variantes.

## 3. Verificación

- [x] 3.1 Comprobar ambas home en móvil y escritorio, con teclado y movimiento reducido: texto visible sin interacción, acciones no recortadas, orden/foco lógico y destino de contacto visible.
- [x] 3.2 Probar cambio de idioma, Destacados/Otros, un filtro técnico y uno de enfoque, anclas existentes de Experiencia y Proyectos, entrada a una ficha y regreso a su tarjeta. Confirmar que las fichas mantienen sus metadatos y que no se introducen rutas ni cambios fuera de alcance.
- [x] 3.3 Ejecutar `pnpm lint` y `pnpm build`; distinguir cualquier fallo preexistente. Hacer una lectura de prueba sin pistas: una persona técnica encuentra stack y ficha; una no técnica puede explicar qué hace Christian y encontrar cómo contactarlo.
