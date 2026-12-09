export const projectPuntoFiel = {
   data: {
      id: "puntofiel",
      imagePath: "/assets/images/projects/puntofiel/general.webp",
      heroImagePath: "/assets/images/projects/puntofiel/hero.webp",
      techStack: [
         "reactnative",
         "supabase",
         "tailwindcss",
         "tanstackquery",
         "zustand",
         "typescript",
      ],
      categories: {
         domain: ["retail"],
         platform: ["mobile"],
         tags: [],
      },
      links: [
         {
            type: "github",
            url: "https://github.com/chrisssp/puntofiel-mobile-app",
         },
         { type: "video", url: "https://youtu.be/k2Ea1Mi4Ou8" },
      ],
      galleryImages: [
         "/assets/images/projects/puntofiel/backend-supabase-postgresql.webp",
      ],
      ecosystem: [
         {
            imagePath: "/assets/images/projects/puntofiel/general.webp",
            techStack: ["reactnative", "expo", "tanstackquery", "zustand"],
            links: [
               {
                  type: "github",
                  url: "https://github.com/chrisssp/puntofiel-mobile-app",
               },
            ],
         },
         {
            imagePath:
               "/assets/images/projects/puntofiel/backend-supabase-postgresql.webp",
            techStack: ["supabase", "postgresql"],
         },
      ],
   },
   en: {
      title: "PuntoFiel",
      subtitle: "Role-Based Loyalty Platform for Local Businesses",
      description:
         "Role-based loyalty app that connects customers, owners, and staff with a simple, transparent rewards flow.",
      homeSummary:
         "Small shops had no simple way to reward regular customers without extra hardware or paperwork. I helped build a mobile app where customers collect points by scanning a code and owners manage staff, products and rewards from one place.",
      fullDescription:
         "Shop owners needed a loyalty program that customers and staff could use without special equipment or manual records. Customers now collect and redeem rewards with a scan, and owners manage their team, catalog and promotions from the same app. It balances customer engagement with day-to-day control, so loyalty feels simple for users and useful for businesses.",
      ctaHighlight:
         "PuntoFiel connects customers, owners, and staff through a role-based loyalty system with QR rewards. Let's discuss how I can build a similar engagement engine for your business.",
      challenge: {
         description:
            "Small businesses needed a loyalty system that could serve customers, employees, and owners without complex hardware or manual tracking.",
         solution:
            "A role-based mobile app with QR point assignment, rewards redemption, and administrative tooling, backed by secure Supabase data policies.",
      },
      ecosystem: {
         items: [
            {
               title: "Mobile App (Customers, Owners, Employees)",
               description:
                  "Role-based app where customers find affiliated businesses, earn points with QR scans, and redeem rewards, while owners manage staff, products, rewards, raffles, and promotions with an audit section.",
            },
            {
               title: "Backend (Supabase + PostgreSQL)",
               description:
                  "Secure backend with PostgreSQL and Supabase policies for rewards, points, and auditability across roles.",
            },
         ],
      },
   },
   es: {
      title: "PuntoFiel",
      subtitle: "Plataforma de lealtad por roles para negocios locales",
      description:
         "App de lealtad por roles que conecta clientes, dueños y empleados con un flujo de recompensas simple y transparente.",
      homeSummary:
         "Los negocios pequeños no tenían una forma sencilla de premiar a sus clientes frecuentes sin equipo extra ni papeleo. Ayudé a construir una app móvil donde los clientes suman puntos escaneando un código y los dueños administran personal, productos y recompensas desde un solo lugar.",
      fullDescription:
         "Los dueños de negocios necesitaban un programa de lealtad que clientes y empleados pudieran usar sin equipo especial ni registros manuales. Hoy los clientes suman y canjean recompensas con un escaneo, y los dueños administran su equipo, catálogo y promociones desde la misma app. Equilibra el engagement del cliente con el control diario del negocio, haciendo la lealtad simple y útil.",
      ctaHighlight:
         "PuntoFiel conecta clientes, dueños y empleados a través de un sistema de lealtad por roles con recompensas QR. Hablemos sobre cómo puedo construir un motor de engagement similar para tu negocio.",
      challenge: {
         description:
            "Los negocios locales necesitaban un sistema de lealtad que funcionara para clientes, empleados y dueños sin procesos manuales ni poca trazabilidad.",
         solution:
            "Una app móvil por roles con QR para puntos y canjes, más herramientas administrativas y auditoría, respaldadas por Supabase.",
      },
      ecosystem: {
         items: [
            {
               title: "App móvil (clientes, dueños, empleados)",
               description:
                  "App por roles donde los clientes encuentran negocios afiliados, ganan puntos con QR y canjean recompensas, mientras los dueños gestionan empleados, productos, recompensas, rifas, promociones y auditoría.",
            },
            {
               title: "Backend (Supabase + PostgreSQL)",
               description:
                  "Backend seguro con PostgreSQL y políticas de Supabase para recompensas, puntos y trazabilidad.",
            },
         ],
      },
   },
};
