export type Locale = "en" | "es"

export const translations = {
  en: {
    // Header
    portfolioYear: "PORTFOLIO / 2026",
    availableForWork: "Available for work",
    location: "Colombia",
    currently: "CURRENTLY",
    position: "COBOL Developer",
    company: "@ Nuek",
    years: "2026 — Present",
    focus: "FOCUS",

    // Hero description
    heroDescription: ["Software Developer at the intersection of", "Legacy systems", "and", "modern technology.", "Expert in", "robust COBOL logic", "with a modern vision for tech evolution."],

    // Work section
    selectedWork: "Professional Experience",
    workYears: "2022 — 2026",
    jobs: [
      {
        year: "2026",
        role: "COBOL Developer",
        company: "Nuek",
        description: "Design, development, and optimization of core COBOL applications on Unix/Linux environments. Automation of high-volume batch workflows and data processing using Shell scripting (.sh) and Control-M orchestration, integrated with relational databases (Oracle) and flat files.",
        stack: ["COBOL", "Linux", "Shell", "Control-M", "Oracle", "SQL"]
      },
      {
        year: "2024",
        role: "COBOL Developer",
        company: "Banco de Bogotá",
        description: "Development of COBOL applications (Online and Batch). Efficient management of large data volumes using VSAM files and process automation via JCL in an IBM environment.",
        stack: ["COBOL", "JCL", "CICS", "VSAM", "Mainframe", "Control-M", "Git", "DB2"]
      },
      {
        year: "2022",
        role: "Junior Software Engineer",
        company: "NTT DATA",
        description: "Coding, testing, and optimization of enterprise software modules. Resolution of critical errors and improvement of execution times in key processes.",
        stack: ["COBOL", "JCL", "Mainframe", "DB2", "SQL", "Git"]
      }
    ],

    // Thoughts section
    recentThoughts: "Featured Projects",
    readMore: "View Code",
    projects: [
      {
        title: "Portfolio Next.js",
        description: "Modern personal website built with Next.js 14, Tailwind CSS, and TypeScript. Features internationalization and dark mode.",
        date: "Dec 2025",
        language: "TypeScript",
        url: "https://github.com/erickfierro/portfolio"
      },
      {
        title: "Sales Statistics Calculator",
        description: "Sales statistics calculator. It provides an efficient solution for calculating and analyzing sales data, allowing users to gain valuable insights into their product and sales performance.",
        date: "Dec 2025",
        language: "COBOL",
        url: "https://github.com/erickfierro/cobol-sales-statistics-calculator"
      }
    ],

    // Connect section
    letsConnect: "Let's Connect",
    connectDescription:
      "Always interested in new opportunities, collaborations, and conversations about technology and design.",
    elsewhere: "ELSEWHERE",

    // Footer
    copyright: "© 2026 Erick Fierro. All rights reserved.",
    builtWith: "Built with Next.js & Tailwind CSS",
    viewSource: "View source",

    // Navigation
    navigateTo: "Navigate to",
    sectionNavigation: "Section navigation",
    sections: {
      intro: "Introduction",
      work: "Professional Experience",
      projects: "Featured Projects",
      connect: "Let's Connect",
    },
  },
  es: {
    // Header
    portfolioYear: "PORTAFOLIO / 2026",
    availableForWork: "Disponible para trabajar",
    location: "Colombia",
    currently: "ACTUALMENTE",
    position: "Desarrollador COBOL",
    company: "@ Nuek",
    years: "2026 — Presente",
    focus: "ENFOQUE",

    // Hero description
    heroDescription: ["Desarrollador de Software en la intersección entre", "sistemas Legacy", "y", "tecnología moderna.", "Experto en", "lógica COBOL robusta", "con una visión actual para la evolución tecnológica."],

    // Work section
    selectedWork: "Experiencia Profesional",
    workYears: "2022 — 2026",
    jobs: [
      {
        year: "2026",
        role: "COBOL Developer",
        company: "Nuek",
        description: "Diseño, desarrollo y optimización de aplicaciones core en COBOL sobre entornos Unix/Linux. Automatización de flujos batch y procesamiento masivo de datos mediante scripts en Shell (.sh) y orquestación con Control-M, integrando bases de datos relacionales (Oracle) y archivos planos.",
        stack: ["COBOL", "Linux", "Shell", "Control-M", "Oracle", "SQL"]
      },
      {
        year: "2024",
        role: "COBOL Developer",
        company: "Banco de Bogotá",
        description: "Desarrollo de aplicaciones COBOL (Online y Batch). Gestión eficiente de grandes volúmenes de datos con archivos VSAM y automatización de procesos mediante JCL en entorno IBM.",
        stack: ["COBOL", "JCL", "CICS", "VSAM", "Mainframe", "Control-M", "Git", "DB2"]
      },
      {
        year: "2022",
        role: "Junior Software Engineer",
        company: "NTT DATA",
        description: "Codificación, pruebas y optimización de módulos de software empresarial. Resolución de errores críticos y mejora de tiempos de ejecución en procesos clave.",
        stack: ["COBOL", "JCL", "Mainframe", "DB2", "SQL", "Git"]
      }
    ],

    // Thoughts section
    recentThoughts: "Proyectos Destacados",
    readMore: "Ver Código",
    projects: [
      {
        title: "Portafolio Next.js",
        description: "Sitio web personal moderno construido con Next.js 14, Tailwind CSS y TypeScript. Incluye internacionalización y modo oscuro.",
        date: "Dec 2025",
        language: "TypeScript",
        url: "https://github.com/erickfierro/portfolio"
      },
      {
        title: "Calculadora De Estadísticas De Ventas",
        description: "Calculadora de estadísticas de ventas. Ofrece una solución eficiente para calcular y analizar datos de ventas, lo que permite a los usuarios obtener información valiosa sobre el rendimiento de sus productos y ventas.",
        date: "Dec 2025",
        language: "COBOL",
        url: "https://github.com/erickfierro/cobol-sales-statistics-calculator"
      }
    ],

    // Connect section
    letsConnect: "Conectemos",
    connectDescription:
      "Siempre interesado en nuevas oportunidades, colaboraciones y conversaciones sobre tecnología y diseño.",
    elsewhere: "EN OTROS LUGARES",

    // Footer
    copyright: "© 2026 Erick Fierro. Todos los derechos reservados.",
    builtWith: "Construido con Next.js & Tailwind CSS",
    viewSource: "Ver código fuente",

    // Navigation
    navigateTo: "Navegar a",
    sectionNavigation: "Navegación de secciones",
    sections: {
      intro: "Introducción",
      work: "Experiencia Profesional",
      projects: "Proyectos Destacados",
      connect: "Conectemos",
    },
  },
} as const

export type Translations = typeof translations.en
