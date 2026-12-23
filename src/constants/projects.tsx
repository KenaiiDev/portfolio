type ProjectCopy = {
  title: string;
  description: string;
  highlights?: string[];
};

export type ProjectType = {
  en: ProjectCopy;
  es: ProjectCopy;
  tech: string[];
  liveURL?: string;
  repoURL: string;
  image: string;
  type?: "web" | "cli";
  featured?: boolean;
};

export const PROJECTS: ProjectType[] = [
  {
    en: {
      title: "¿Hay paro? — Strike Tracker",
      description:
        "Answers one question every morning: is there a strike in Buenos Aires today? It tracks 10 sectors, from buses and trains to schools and banks.",
      highlights: [
        "Rule-based classifier that tells active, announced and called-off strikes apart, measured for precision and recall on labeled headlines.",
        "Checks the publication date of the original article to discard old news that Google News serves as new.",
        "Web push notifications only for the sectors each person chooses.",
      ],
    },
    es: {
      title: "¿Hay paro?",
      description:
        "Responde una pregunta cada mañana: ¿hay paro hoy en Buenos Aires? Sigue 10 sectores, desde colectivos y trenes hasta escuelas y bancos.",
      highlights: [
        "Clasificador por reglas que distingue paros activos, anunciados y levantados, con precisión y recall medidos sobre titulares etiquetados.",
        "Verifica la fecha de publicación de la nota original para descartar noticias viejas que Google News muestra como nuevas.",
        "Notificaciones push solo de los sectores que elige cada persona.",
      ],
    },
    tech: [
      "Next.js",
      "TypeScript",
      "Upstash Redis",
      "Supabase",
      "Web Push",
      "Vitest",
    ],
    image: "hayParo",
    liveURL: "https://hayparo.com.ar/",
    repoURL: "https://github.com/KenaiiDev/el-paro-de-hoy",
    featured: true,
  },
  {
    en: {
      title: "CV Adapter",
      description:
        "CLI that tailors your CV to a specific job offer with AI and exports it as an ATS-friendly PDF, Word or Markdown file.",
      highlights: [
        "The AI selects and orders your experience; titles, companies and dates always come from your profile.",
        "Layered architecture with five interchangeable AI providers: Groq, Gemini, OpenAI, Anthropic and Ollama.",
        "Includes an MCP server to generate CVs from an AI assistant, with your approval before exporting.",
      ],
    },
    es: {
      title: "CV Adapter",
      description:
        "CLI que adapta tu CV a una oferta laboral con IA y lo exporta en PDF compatible con ATS, Word o Markdown.",
      highlights: [
        "La IA selecciona y ordena tu experiencia; los puestos, empresas y fechas siempre salen de tu perfil.",
        "Arquitectura en capas con cinco proveedores de IA intercambiables: Groq, Gemini, OpenAI, Anthropic y Ollama.",
        "Incluye un servidor MCP para generar CVs desde un asistente de IA, con tu aprobación antes de exportar.",
      ],
    },
    tech: ["TypeScript", "Node.js", "MCP", "Zod", "pdfmake", "Vitest"],
    repoURL: "https://github.com/KenaiiDev/cv-adapter",
    image: "cvAdapterCli",
    type: "cli",
    featured: true,
  },
  {
    en: {
      title: "MiniMax Usage — Desktop Tray App",
      description:
        "Tray app for Linux and Windows that shows MiniMax plan usage at a glance. Stores the API key in the OS keyring and sends no telemetry.",
    },
    es: {
      title: "MiniMax Usage — App de Escritorio",
      description:
        "App de bandeja para Linux y Windows que muestra el consumo del plan de MiniMax. Guarda la API key en el llavero del sistema y no envía telemetría.",
    },
    tech: ["Rust", "Tauri", "TypeScript"],
    image: "minimaxUsage",
    repoURL: "https://github.com/KenaiiDev/minimax-usage",
  },
  {
    en: {
      title: "Slicer — Board Cutting Optimizer",
      description:
        "Design cutting boards and export PDF plans with piece measurements. Full side-to-side or free straight cuts — optimize your material usage.",
    },
    es: {
      title: "Slicer — Optimizador de Cortes",
      description:
        "Diseñá tableros y exportá planos en PDF con mediciones de piezas. Cortes completos o libres — optimizá el uso de material.",
    },
    tech: ["Next.js", "TypeScript", "React", "Canvas API", "jsPDF"],
    image: "slicer",
    liveURL: "https://slicer-ecru.vercel.app/",
    repoURL: "https://github.com/KenaiiDev/slicer",
  },
  {
    en: {
      title: "Gluten-Free Product Verifier",
      description:
        "Search ANMAT's official ALG database to check if packaged foods are celiac-safe. Puppeteer scraper, Upstash Redis cache, debounced multi-field search, GitHub Actions cron, and a 3-state animated background.",
    },
    es: {
      title: "Verificador de Productos Sin TACC",
      description:
        "Consultá el Listado ALG oficial de ANMAT para ver si un producto es apto para celíacos. Scraper con Puppeteer, caché en Upstash Redis, búsqueda multi-campo con debounce, cron en GitHub Actions y fondo animado de 3 estados.",
    },
    tech: ["Next.js", "TypeScript", "Puppeteer", "Upstash Redis", "Tailwind"],
    image: "sintacc",
    liveURL: "https://sintacc-six.vercel.app/",
    repoURL: "https://github.com/KenaiiDev/sintacc",
  },
  {
    en: {
      title: "TypeRush — Code Typing Practice",
      description:
        "A monkeytype for code. Practice with real snippets in 3 languages and get detailed stats when you finish.",
    },
    es: {
      title: "TypeRush — Practicá Tipeo de Código",
      description:
        "Un monkeytype pero para código. Practicá con snippets reales en 3 lenguajes y obtené estadísticas al terminar.",
    },
    tech: ["Next.js", "TypeScript", "React", "Tailwind"],
    image: "typerush",
    liveURL: "https://typerush-frontend.vercel.app/",
    repoURL: "https://github.com/KenaiiDev/typerush",
  },
];
