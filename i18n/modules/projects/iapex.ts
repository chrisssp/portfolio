export const projectIapex = {
   data: {
      id: "iapex",
      featured: true,
      imagePath: "/assets/images/projects/iapex/general.webp",
      heroImagePath: "/assets/images/projects/iapex/hero.webp",
      techStack: [
         "angular",
         "react",
         "ionic",
         "springboot",
         "java",
         "postgresql",
         "mongodb",
         "python",
         "typescript",
      ],
      categories: {
         domain: ["health"],
         platform: ["web", "mobile", "api"],
         tags: ["ai-ml", "research"],
      },
      links: [
         { type: "github", url: "https://github.com/iapex-org" },
         { type: "video", url: "https://youtu.be/WPlo9SK-dgw" },
         {
            type: "paper",
            url: "https://virtual.cuautitlan.unam.mx/intar/wp-content/uploads/sites/19/2025/12/166-A-Hybrid-Artificial-Intelligent-System-for-Missing-JORGE-CHRISTIAN-SERRANO-PUERTOS.pdf",
         },
      ],
      galleryImages: [
         "/assets/images/projects/iapex/neural-core.webp",
         "/assets/images/projects/iapex/the-mobile-client-family-side.webp",
         "/assets/images/projects/iapex/the-web-portal-institutional-side.webp",
         "/assets/images/projects/iapex/core-api.webp",
      ],
      certificates: [
         {
            filePath:
               "/assets/docs/certificates/Certificado_CEIAAIT_2025_Christian_Serrano.pdf",
            issuer: "FES Cuautitlán, UNAM",
            date: "Nov 2025",
         },
         {
            filePath:
               "/assets/docs/certificates/Carta_Intencion_Uso_IAPEX_IMSS_Christian_Serrano.pdf",
            issuer: "IMSS General de Córdoba",
            date: "Nov 2025",
         },
         {
            filePath:
               "/assets/docs/certificates/Carta_Validacion_IAPEX_IMSS_Christian_Serrano.pdf",
            issuer: "IMSS General de Córdoba",
            date: "Nov 2025",
         },
         {
            filePath:
               "/assets/docs/certificates/Certificado_Conferencia_IAPEX_CBTIS_2025_Christian_Serrano.pdf",
            issuer: "CBTIS de Córdoba — SNCT 2025",
            date: "2025",
         },
         {
            filePath:
               "/assets/docs/certificates/Certificado_FERVECI_2025_Christian_Serrano.pdf",
            issuer: "COVEICYDET — FERVECI 2025",
            date: "Dec 2025",
         },
      ],
      ecosystem: [
         {
            imagePath: "/assets/images/projects/iapex/neural-core.webp",
            techStack: ["django", "scikitlearn", "python"],
            links: [
               {
                  type: "github",
                  url: "https://github.com/iapex-org/search-api",
               },
               {
                  type: "paper",
                  url: "https://virtual.cuautitlan.unam.mx/intar/wp-content/uploads/sites/19/2025/12/166-A-Hybrid-Artificial-Intelligent-System-for-Missing-JORGE-CHRISTIAN-SERRANO-PUERTOS.pdf",
               },
            ],
         },
         {
            imagePath:
               "/assets/images/projects/iapex/the-mobile-client-family-side.webp",
            techStack: ["react", "ionic", "tailwindcss"],
            links: [
               {
                  type: "github",
                  url: "https://github.com/iapex-org/mobile-app",
               },
            ],
         },
         {
            imagePath:
               "/assets/images/projects/iapex/the-web-portal-institutional-side.webp",
            techStack: ["angular", "bootstrap"],
            links: [
               {
                  type: "github",
                  url: "https://github.com/iapex-org/web-app",
               },
            ],
         },
         {
            imagePath: "/assets/images/projects/iapex/core-api.webp",
            techStack: ["springboot", "mongodb"],
            links: [
               {
                  type: "github",
                  url: "https://github.com/iapex-org/core-api",
               },
            ],
         },
      ],
   },
   en: {
      title: "IAPEX (Encuéntrame)",
      subtitle: "Hybrid AI Ecosystem for Patient Identification",
      description:
         "Biometric system identifying unconscious patients in seconds, reducing emergency ID delays by over 90% compared to manual protocols.",
      homeSummary:
         "When a patient arrives without identification, their family may not know where to look. I helped develop a research system that compares photos and descriptions to show families possible matches without revealing a patient's identity before verification.",
      fullDescription:
         "Families searching for a missing patient had no clear way to compare what they knew with hospital records, and hospitals had no shared channel to help them. The system lets families send a description and see possible matches, while medical staff keep control of identity verification. A centralized platform bridging the gap between unidentified hospital patients and searching families using a hybrid fusion of facial and textual signals to maximize identification accuracy under strict privacy protocols.",
      challenge: {
         description:
            "Hospitals rely on isolated, manual protocols to register 'John Does,' creating a critical data disconnect with families who search blindly in morgues and ERs.",
         solution:
            "A privacy-focused ecosystem connecting institutional data with public queries through a secure biometric matching core, reducing identification time from days to seconds.",
      },
      ecosystem: {
         items: [
            {
               title: "Neural Core",
               description:
                  "The heart of IAPEX. Fuses FaceNet embeddings (Euclidean distance) with text filters to rank candidates, significantly reducing false positives compared to standard recognition.",
            },
            {
               title: "The Mobile Client (Family Side)",
               description:
                  "Secure interface for families to input descriptions. It displays potential matches based on similarity scores, protecting patient privacy until verification.",
            },
            {
               title: "The Web Portal (Institutional Side)",
               description:
                  "Secure web portal for medical staff to register patients using morphological traits and photographs under strict RBAC (Role-Based Access Control).",
            },
            {
               title: "Core API",
               description:
                  "Central orchestration layer connecting the neural core, institutional portal, and mobile interface. Manages identity, access control, and data synchronization across the ecosystem.",
            },
         ],
      },
      certificates: [
         { title: "CEIAAIT 2025 — Oral Presentation" },
         { title: "IMSS — Letter of Intent (Nov 2025)" },
         { title: "IMSS — Project Validation (Nov 2025)" },
         { title: "CBTIS Córdoba — Science & Technology Week Talk" },
         { title: "FERVECI 2025 — Participation" },
      ],
      ctaHighlight:
         "IAPEX reduced patient identification from days to seconds using hybrid AI fusion of facial and textual signals. Let's explore how I can bring similar precision to your projects.",
   },
   es: {
      title: "IAPEX (Encuéntrame)",
      subtitle: "Ecosistema híbrido de IA para identificación de pacientes",
      description:
         "Sistema biométrico que identifica pacientes inconscientes en segundos, reduciendo los retrasos en la identificación de emergencias en más del 90% frente a protocolos manuales.",
      homeSummary:
         "Cuando alguien ingresa a urgencias sin identificación, su familia puede no saber en qué hospital buscar. Ayudé a desarrollar un sistema de investigación que compara fotos y descripciones para mostrar posibles coincidencias sin revelar la identidad del paciente antes de verificarla.",
      fullDescription:
         "Las familias que buscaban a un paciente desaparecido no tenían una forma clara de comparar lo que sabían con los registros hospitalarios, y los hospitales no contaban con un canal común para ayudarlas. El sistema permite enviar una descripción y ver posibles coincidencias, mientras el personal médico conserva el control de la verificación de identidad. Una plataforma centralizada que cierra la brecha entre los pacientes hospitalizados no identificados y las familias buscadoras utilizando una fusión híbrida de señales faciales y textuales para maximizar la precisión bajo estrictos protocolos de privacidad.",
      challenge: {
         description:
            "Los hospitales dependen de protocolos manuales y aislados para registrar a personas desconocidas, creando una desconexión de datos crítica con las familias que buscan a ciegas en morgues y salas de emergencia.",
         solution:
            "Un ecosistema enfocado en la privacidad que conecta datos institucionales con consultas públicas a través de un núcleo seguro de coincidencia biométrica, reduciendo el tiempo de identificación de días a segundos.",
      },
      ecosystem: {
         items: [
            {
               title: "Núcleo neural",
               description:
                  "El corazón de IAPEX. Fusiona embeddings de FaceNet (distancia euclidiana) con filtros de texto para clasificar candidatos, reduciendo significativamente los falsos positivos comparado con el reconocimiento estándar.",
            },
            {
               title: "Cliente móvil",
               description:
                  "Interfaz segura para que las familias ingresen descripciones y visualicen posibles coincidencias basadas en puntajes de similitud, protegiendo la privacidad hasta la verificación.",
            },
            {
               title: "Portal web institucional",
               description:
                  "Portal web seguro para que el personal médico registre pacientes utilizando rasgos morfológicos y fotografías bajo un estricto control de acceso basado en roles (RBAC).",
            },
            {
               title: "API Central",
               description:
                  "Capa de orquestación central que conecta el núcleo neural, el portal institucional y la interfaz móvil. Gestiona identidad, control de acceso y sincronización de datos en todo el ecosistema.",
            },
         ],
      },
      certificates: [
         { title: "CEIAAIT 2025 — Ponencia oral" },
         { title: "IMSS — Carta de intención de uso (Nov 2025)" },
         { title: "IMSS — Carta de validación del proyecto (Nov 2025)" },
         {
            title: "CBTIS Córdoba — Conferencia Semana Nacional de Ciencia y Tecnología 2025",
         },
         { title: "FERVECI 2025 — Participación" },
      ],
      ctaHighlight:
         "IAPEX redujo la identificación de pacientes de días a segundos mediante una fusión híbrida de señales faciales y textuales. Exploremos cómo puedo aportar una precisión similar a tus proyectos.",
   },
};
