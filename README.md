# NHL — Languages

Plataforma multilingüe n0m4dH Languages. Inglés disponible; japonés en preparación.

## Estado
- Plantilla didáctica y web inicial: validadas por la usuaria.
- B1: 12 módulos, 120 microunidades planificadas (84 generales y 36 técnicas).
- Module 01 — Identity & Communication: 10 microunidades y checkpoint disponibles.
- Module 02 — Daily Life & Routines: 10 microunidades y checkpoint disponibles.
- Module 02: contenido validado por la usuaria.
- Module 03 — Space & Location: 10 microunidades y checkpoint disponibles.
- Module 03: contenido validado por la usuaria.
- Module 04 — Objects & Quantities: 10 microunidades y checkpoint disponibles.
- Module 04: contenido validado por la usuaria.
- Module 05 — Past Events: 10 microunidades y checkpoint disponibles.
- Module 05: contenido validado por la usuaria.
- Module 06 — Experiences: 10 microunidades y checkpoint disponibles.
- Module 06: contenido validado por la usuaria.
- Module 07 — Future & Planning: 10 microunidades y checkpoint disponibles.
- Module 07: contenido validado por la usuaria.
- Module 08 — Ability & Obligation: 10 microunidades y checkpoint disponibles.
- Module 08: contenido validado por la usuaria.
- Module 09 — Descriptions & Comparisons: 10 microunidades y checkpoint disponibles.
- Module 09: contenido validado por la usuaria.
- Module 10 — Conditions & Consequences: 10 microunidades y checkpoint disponibles.
- Module 10: contenido validado por la usuaria.
- Module 11 — Opinions & Social Interaction: 10 microunidades y checkpoint disponibles.
- Module 11: contenido validado por la usuaria.
- Module 12 — Integration & Communication: 10 microunidades y checkpoint disponibles.
- B1: 120/120 microunidades y 12 checkpoints publicados; módulo 12 validado.
- B1+: 8 módulos puente B1→B2; 48 microunidades publicadas (32 generales, 16 de inglés técnico defensivo y profesional), 14 repasos entre módulos. Pendiente de validación curricular por la usuaria.
- B2: 8 módulos y 48 microunidades publicadas (32 generales, 16 de inglés técnico defensivo y profesional), 160 preguntas autocorregibles, 16 textos breves de comprensión integrados y 14 repasos entre módulos. Pendiente de validación curricular por la usuaria.
- B2+ y C1: planificados.
- A1 y A2: 8 módulos y 32 microunidades por nivel; primer módulo de cada nivel publicado (4 unidades), los demás pendientes.
- Itinerarios independientes General y Cybersecurity (técnico desde B1). Checkpoints originales B1 conservados como integración opcional.
- Repaso del módulo inmediatamente anterior, al terminar cada módulo desde el 02, por itinerario y nivel. El progreso original se conserva.
- Examen de nivel orientativo A1–C1: seis preguntas por bloque, umbral 5/6. No es una certificación ni evalúa todas las competencias.

## Sitio estático
Abrir `index.html` o publicar la raíz de la rama `main` mediante GitHub Pages. No requiere dependencias ni compilación.

- `assets/curriculum.js`: índice curricular.
- `assets/app.js`: navegación, motor de lecciones, progreso local y síntesis de voz.
- `assets/lessons.js`: contenidos de los módulos 01–12 y sus checkpoints (G01 se conserva como piloto original).
- `assets/style.css`: paleta y diseño adaptable.
- `assets/nhl-logo.png`: nuevo emblema NHL, utilizado también como favicon.
- `assets/nhl-social-v2.png`: portada social NHL con emblema canónico; metadatos Open Graph y Twitter Card en `index.html`.

- `assets/beginner.js`: índice A1/A2, primeros módulos y banco de preguntas de nivel.
- `assets/b1plus.js`: currículo completo B1+, microunidades con pronunciación, ejemplos, autoevaluación y producción. Los IDs B1/A1/A2 permanecen estables.

- `assets/b2.js`: currículo B2, textos originales con pronunciación figurada y traducción, ejemplos, comprensión, autoevaluación y producción. Los IDs previos y claves de progreso no cambian.

## Arquitectura multilingüe y navegación
- `assets/languages.js`: registro de idiomas con identificador estable, nombre, disponibilidad, locale de voz, niveles, itinerarios y espacio de progreso.
- `#languages`: explorador general; `#language/en`: índice desplegable de inglés; `#language/ja`: reservado para japonés, sin contenido publicado.
- Las URLs anteriores de niveles, módulos, unidades, repasos y expresiones se conservan; las de módulos abren su nivel y módulo dentro del índice.
- `nhl-last-study-v1`: última actividad por idioma; Inicio permite retomar la actividad directamente. No cambia los datos de hábitos.
- Navegación móvil inferior, selector de tema y controles de unidad persistentes durante la lectura.
- Las claves `nhe-*-v1` y los objetos de datos NHE internos se conservan exclusivamente por compatibilidad con el curso inglés y el progreso almacenado. Las nuevas lenguas usarán un espacio independiente. El cambio de dominio de GitHub Pages no transfiere automáticamente localStorage del dominio antiguo.
- Perfil es local; no hay autenticación hasta integrar Core.
- Navegación móvil y escritorio y portada de redes validadas por la usuaria. Valencià permanece como aplicación independiente, fuera de NHL.

## Paleta
#0D1321 · #1D2D44 · #3E5C76 · #748CAB · #F0EBD8.

El progreso se guarda localmente si el navegador lo permite. El audio depende de las voces de síntesis disponibles; no hay grabación ni evaluación automática de voz.

## Apoyo bilingüe
`assets/glossary.js` contiene traducciones y pronunciaciones figuradas aproximadas para hispanohablantes; la pronunciación real se refuerza mediante audio. Estas ayudas se muestran únicamente en material de estudio y ejemplos, no en títulos, subtítulos ni navegación. Como excepción, el objetivo de cada microunidad incluye la pronunciación figurada de su frase en inglés, sin duplicar la explicación en castellano.

### Complementary vocabulary modules

Idioms & Fixed Expressions and Phrasal Verbs each start with 9 illustrated expressions in 3 short groups (everyday, work and cybersecurity). Includes approximate Spanish pronunciation, British English browser audio, examples, grammar/register notes, recall mode and independent local progress (`nhe-expression-progress-v1`). The original B1 content and progress IDs are unchanged.

### Mi progreso y hábitos
El panel solo muestra los niveles, módulos complementarios, repasos, checkpoints y resultados de examen que se han comenzado realmente o completado. El registro local `nhe-habit-v1` contabiliza tiempo estimado de estudio en páginas de contenido visibles y enfocadas (umbral de 10 segundos o interacción explícita; pausa tras 90 segundos de inactividad). No incluye navegación, pestañas ocultas ni reconstrucción del histórico. Los datos no se envían a ningún servidor; los avances anteriores mantienen su formato original.
