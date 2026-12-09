// src/i18n/types.ts

// --------------------------------------------------------
// 1. Interfaces auxiliares
// --------------------------------------------------------

export interface ExperienceItem {
   role: string;
   company: string;
   location: string;
   remote?: string;
   product?: string;
   projectId?: string;
   date: string;
   description: string;
   tags?: string[];
   link?: {
      url: string;
      label: string;
   };
}

export interface ProjectLink {
   type: "github" | "demo" | "landing" | "figma" | "video" | "paper";
   url: string;
}

export interface CertificateItem {
   title: string;
   filePath: string;
   issuer?: string;
   date?: string;
}

export interface EcosystemItem {
   title: string;
   description: string;
   imagePath: string;
   techStack: string[];
   links?: ProjectLink[];
}

export type Domain = "health" | "fintech" | "logistics" | "retail";
export type Platform = "web" | "mobile" | "api" | "landing";
export type VerticalTag =
   | "ai-ml"
   | "iot-wearables"
   | "hackathon"
   | "research"
   | "enterprise";

export interface ProjectCategories {
   domain: Domain[];
   platform: Platform[];
   tags: VerticalTag[];
}

export interface ProjectItem {
   id: string;
   featured?: boolean;
   title: string;
   subtitle?: string;
   description: string;
   homeSummary?: string;
   fullDescription?: string;
   imagePath: string;
   heroImagePath?: string;
   techStack: string[];
   categories: ProjectCategories;
   links?: ProjectLink[];
   challenge?: {
      description: string;
      solution: string;
   };
   ecosystem?: {
      items: EcosystemItem[];
   };
   certificates?: CertificateItem[];
   galleryImages?: string[];
   ctaHighlight?: string;
}

export interface EducationItem {
   institution: string;
   degree: string;
   date: string;
   achievement?: string;
}

export interface LanguageItem {
   language: string;
   level: string;
}

export interface ProjectModule {
   data: {
      id: string;
      featured?: boolean;
      imagePath: string;
      heroImagePath?: string;
      techStack: string[];
      categories: ProjectCategories;
      links: { type: string; url: string }[];
      ecosystem?: {
         imagePath: string;
         techStack: string[];
         links?: ProjectLink[];
      }[];
      certificates?: {
         filePath: string;
         issuer?: string;
         date?: string;
      }[];
      galleryImages?: string[];
   };
   en: {
      title: string;
      subtitle: string;
      description: string;
      fullDescription: string;
      challenge?: {
         description: string;
         solution: string;
      };
      ecosystem?: {
         items: {
            title: string;
            description: string;
         }[];
      };
      certificates?: {
         title: string;
         filePath?: string;
      }[];
   };
   es: {
      title: string;
      subtitle: string;
      description: string;
      fullDescription: string;
      challenge?: {
         description: string;
         solution: string;
      };
      ecosystem?: {
         items: {
            title: string;
            description: string;
         }[];
      };
      certificates?: {
         title: string;
         filePath?: string;
      }[];
   };
}

// --------------------------------------------------------
// 2. Interfaz principal del diccionario
// --------------------------------------------------------

export interface ChatDict {
   soundTitle: string;
   muteSound: string;
   enableSound: string;
   newChat: string;
   openChat: string;
   closeChat: string;
   sendMessage: string;
   inputPlaceholder: string;
   conversationEnded: string;
   newConversation: string;
   chatLogLabel: string;
   chatPanelLabel: string;
   privacyHint: string;
   readPost: string;
   article: string;
   code: string;
   landing: string;
   demo: string;
   certificates: string;
   experience: string;
   email: string;
   github: string;
   linkedin: string;
   cv: string;
   about: string;
}

export interface UiDict {
   openMenu: string;
   closeTooltip: string;
   close: string;
   previousImage: string;
   nextImage: string;
}

export interface MusicDict {
   playAmbient: string;
   pauseAmbient: string;
}

export interface Dictionary {
   nav: {
      experience: string;
      projects: string;
      about: string;
      goBack: string;
      language: string;
      themeLight: string;
      themeDark: string;
      themeSystem: string;
      blog: string;
   };

   hero: {
      role: string;
      headline: string;
      intro: string;
      stats: {
         value: string;
         label: string;
         tooltip: string;
      }[];
      description: string;
      actions: {
         cv: string;
         cvLink: string;
         contact: string;
         email: string;
         emailMenu: {
            send: string;
            sendSub: string;
            copy: string;
            copySub: string;
            copied: string;
         };
         linkedin: string;
         github: string;
      };
   };

   experience: {
      title: string;
      items: ExperienceItem[];
   };

   about: {
      title: string;
      p1: string;
      p2: string;
      philosophy: string;
      quote: string;
      educationTitle: string;
      education: EducationItem[];
      languagesTitle: string;
      languages: LanguageItem[];
      tooltipMidudev: string;
      tooltipMouredev: string;
   };

   projects: {
      title: string;
      subtitleLink: string;
      items: ProjectItem[];
      sections: {
         challenge: string;
         challengeTitle: string;
         solutionTitle: string;
         ecosystem: string;
         recognitions: string;
      };
      actions: {
         view_code: string;
         view_demo: string;
         view_landing: string;
         view_design: string;
         view_video: string;
         view_details: string;
         read_paper: string;
         view_certificate: string;
         tab_featured: string;
         tab_all: string;
         filter: string;
         filter_tech: string;
         filter_focus: string;
         clear_filters: string;
         clear_all: string;
         no_projects_match: string;
         show_more: string;
         show_less: string;
      };
   };

   filters: {
      focus: Record<string, string>;
   };

   cta: {
      home: {
         title: string;
         description: string;
      };
      title: string;
      description: string;
      projectDescription: string;
      actions: {
         talk: string;
         copy: string;
      };
   };

   footer: {
      rights: string;
   };

   notFound: {
      title: string;
      description: string;
      goHome: string;
   };

   blog: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      filterByTags: string;
      tagFilterPrefix: string;
      noArticlesTitle: string;
      noArticlesDescription: string;
      readMore: string;
      readTime: string;
      prevPost: string;
      nextPost: string;
      relatedPosts: string;
      resources: string;
      viewOnLinkedin: string;
      tableOfContents: string;
      share: string;
      copyLink: string;
      copied: string;
      shareFallback: string;
      shareLinkedin: string;
      shareX: string;
      shareReddit: string;
      shareWhatsapp: string;
      feedDescription: string;
      pagination: {
         label: string;
         previousPage: string;
         nextPage: string;
         page: string;
         goToPage: string;
      };
   };

   chat: ChatDict;

   ui: UiDict;

   music: MusicDict;
}
