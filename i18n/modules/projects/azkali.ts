export const projectAzkali = {
   data: {
      id: "azkali",
      featured: true,
      imagePath: "/assets/images/projects/azkali/general.webp",
      heroImagePath: "/assets/images/projects/azkali/hero.webp",
      techStack: [
         "reactnative",
         "supabase",
         "tailwindcss",
         "postgresql",
         "python",
         "gemini",
         "typescript",
      ],
      categories: {
         domain: ["fintech"],
         platform: ["landing", "mobile"],
         tags: ["ai-ml", "hackathon"],
      },
      links: [
         { type: "landing", url: "https://azkali-landing.vercel.app/" },
         { type: "github", url: "https://github.com/chrisssp/azkali" },
         { type: "video", url: "https://youtu.be/orvfws_kxcc" },
      ],
      galleryImages: [
         "/assets/images/projects/azkali/product-landing-page.webp",
         "/assets/images/projects/azkali/ai-mobile-experience.webp",
         "/assets/images/projects/azkali/ai-and-supabase-backend.webp",
      ],
      certificates: [
         {
            filePath:
               "/assets/docs/certificates/Certificado_TalentLand_2026_Christian_Serrano.pdf",
            issuer: "Talent Land 2026",
            date: "April 2026",
         },
      ],
      ecosystem: [
         {
            imagePath:
               "/assets/images/projects/azkali/product-landing-page.webp",
            techStack: ["react", "tailwindcss"],
            links: [
               { type: "demo", url: "https://azkali-landing.vercel.app/" },
               { type: "github", url: "https://github.com/chrisssp/azkali" },
            ],
         },
         {
            imagePath:
               "/assets/images/projects/azkali/ai-mobile-experience.webp",
            techStack: ["reactnative", "expo", "tailwindcss", "gluestack"],
            links: [
               { type: "github", url: "https://github.com/chrisssp/azkali" },
            ],
         },
         {
            imagePath:
               "/assets/images/projects/azkali/ai-and-supabase-backend.webp",
            techStack: ["supabase", "postgresql", "python", "gemini"],
            links: [
               { type: "github", url: "https://github.com/chrisssp/azkali" },
            ],
         },
      ],
   },
   en: {
      title: "Azkali",
      subtitle: "Behavioral AI Financial Copilot for Gen Z",
      description:
         "Behavioral financial copilot that generates cognitive friction on impulsive purchases by showing costs in work hours, redirecting capital to savings.",
      homeSummary:
         "To help young people think twice about impulse purchases, I led the team that built Azkali in 48 hours at Talent Land 2026. The prototype shows how many hours of work a purchase costs before someone decides to buy.",
      fullDescription:
         "Young people often spend on impulse and only notice the cost later.\n\nIn a 48-hour hackathon we built a working prototype that shows each purchase as hours of work before confirming it.\n\nIt analyzes spending in real time and turns prices into work hours to encourage saving.",
      challenge: {
         description:
            "Gen Z faces high levels of impulsive spending and low financial literacy. Traditional banking apps feel rigid and fail to engage younger informal workers who lack saving habits.",
         solution:
            "An AI copilot integrated with partners like Grupo Salinas that uses behavioral economics to trigger saving actions at the point of purchase through gamification and rewards.",
      },
      certificates: [{ title: "Genius Arena Hackathon — Participation" }],
      ecosystem: {
         items: [
            {
               title: "Product Landing Page",
               description:
                  "High-conversion landing page built with React. It serves as the primary touchpoint for users, explaining the behavioral AI engine and value proposition.",
            },
            {
               title: "AI Mobile Experience",
               description:
                  "React Native application featuring a conversational AI interface. It uses Nativewind for styling and Expo for seamless hardware integration, providing a fluid UX for Gen Z.",
            },
            {
               title: "AI & Supabase Backend",
               description:
                  "Robust backend orchestrating Gemini AI logic. It leverages Supabase for real-time storage, RLS-protected database, and authentication.",
            },
         ],
      },
      ctaHighlight:
         "Azkali was built in 48 hours at Talent Land 2026 — a behavioral AI copilot that turns impulsive spending into saving habits. Let's explore what rapid prototyping with AI can do for your ideas.",
   },
   es: {
      title: "Azkali",
      subtitle: "Copiloto financiero con IA conductual para la Gen Z",
      description:
         "Copiloto financiero conductual que genera fricción cognitiva en compras impulsivas al mostrar costos en horas de trabajo, redirigiendo capital al ahorro.",
      homeSummary:
         "Para ayudar a jóvenes a pensarlo dos veces antes de comprar por impulso, lideré al equipo que creó Azkali en 48 horas en Talent Land 2026. El prototipo muestra el precio en horas de trabajo para que cada persona pueda decidir si vale la pena comprar.",
      fullDescription:
         "Muchos jóvenes gastan por impulso y solo notan el costo después.\n\nEn un hackatón de 48 horas construimos un prototipo funcional que muestra cada compra como horas de trabajo antes de confirmarla.\n\nAnaliza el gasto en tiempo real y traduce los precios en horas de trabajo para fomentar el ahorro.",
      challenge: {
         description:
            "La Gen Z enfrenta altos niveles de gasto impulsivo y baja educación financiera. Las apps bancarias tradicionales se sienten rígidas y no logran atraer a trabajadores informales jóvenes sin hábitos de ahorro.",
         solution:
            "Un copiloto de IA integrado con socios como Grupo Salinas que utiliza economía conductual para disparar acciones de ahorro en el punto de compra mediante gamificación.",
      },
      certificates: [{ title: "Genius Arena Hackathon — Participación" }],
      ecosystem: {
         items: [
            {
               title: "Landing page del producto",
               description:
                  "Landing page de alta conversión construida con React. Sirve como el principal punto de contacto para los usuarios, explicando el motor de IA conductual y la propuesta de valor.",
            },
            {
               title: "Experiencia móvil con IA",
               description:
                  "Aplicación en React Native con una interfaz de IA conversacional. Utiliza Nativewind para el estilo y Expo para una integración perfecta, proporcionando una UX fluida para la Gen Z.",
            },
            {
               title: "Backend con IA y Supabase",
               description:
                  "Backend robusto que orquesta la lógica de Gemini AI. Aprovecha Supabase para almacenamiento en tiempo real, base de datos protegida con RLS y autenticación.",
            },
         ],
      },
      ctaHighlight:
         "Azkali se construyó en 48 horas durante Talent Land 2026 — un copiloto de IA conductual que transforma el gasto impulsivo en hábitos de ahorro. Exploremos qué puede hacer la prototipación rápida con IA para tus ideas.",
   },
};
