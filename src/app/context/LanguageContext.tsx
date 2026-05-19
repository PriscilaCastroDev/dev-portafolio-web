import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "es" | "en";

const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      skills: "Skills",
      experience: "Experiencia",
      projects: "Proyectos",
      certificates: "Certificados",
      contact: "Contacto",
      cta: "Contáctame",
    },
    hero: {
      badge: "Disponible para nuevas oportunidades",
      greeting: "¡Hola Mundo!",
      description:
        "Construyendo soluciones digitales robustas y escalables. Apasionado por la arquitectura de software limpia, el rendimiento y la experiencia de usuario.",
      viewProjects: "Ver Proyectos",
      downloadCV: "Descargar CV",
      stats: {
        years: "Años exp.",
        projects: "Proyectos",
        technologies: "Tecnologías",
      },
    },
    about: {
      tag: "// 01. about_me",
      title: "Sobre",
      highlight: "Mí",
      p1: "Soy una",
      p1Highlight: "Ingeniera de Software",
      p1Rest:
        "enfocada en el desarrollo Backend y Full-Stack, con experiencia diseñando y construyendo aplicaciones web robustas y escalables. Me especializo en Java, Spring Boot, arquitecturas basadas en microservicios y el diseño de APIs REST eficientes.",
      p2: "Mi enfoque combina una sólida base de ingeniería con la pasión por la",
      p2Highlight: "arquitectura de software limpia.",
      p2Rest:
        "Disfruto enfrentar desafíos técnicos complejos, desde la gestión de bases de datos hasta la integración con el ecosistema Frontend en React, transformando problemas en soluciones elegantes y estructuradas.",
      p3: "Soy una aprendiz constante. Cuando no estoy programando, me dedico a explorar nuevas tecnologías, profundizar en la",
      p3Highlight: "Cloud, DevOps, AI, and Machine Learning",
      p3Rest:
        ", y buscar formas de hacer que los sistemas sean cada vez más rápidos, seguros y eficientes.",
      terminal: {
        role: "Software Engineer",
        location: "Saltillo, MX",
        experience: "4+ years",
        openToWork: "true",
      },
      highlights: [
        {
          title: "Clean Code",
          desc: "Código legible, mantenible y siguiendo buenas prácticas de ingeniería.",
        },
        {
          title: "Arquitectura",
          desc: "Diseño de sistemas escalables y orientados a microservicios.",
        },
        {
          title: "Full Stack",
          desc: "Dominio del stack completo desde frontend hasta infraestructura cloud.",
        },
        {
          title: "Performance",
          desc: "Optimización de rendimiento y experiencias de usuario fluidas.",
        },
      ],
      funFacts: {
        tag: "// fun_facts",
        items: [
          { value: "500K+", label: "Líneas de código" },
          { value: "98%", label: "Uptime promedio" },
          { value: "∞", label: "Tazas de café" },
        ],
      },
    },
    skills: {
      tag: "// 02. skills",
      title: "Stack",
      highlight: "Tecnológico",
      alsoWith: "// también trabajo con",
    },
    experience: {
      tag: "// 03. experience",
      title: "Experiencia",
      highlight: "Laboral",
      items: [
        {
          role: "Software Engineer",
          company: "TXM Global Services S.A. de C.V.",
          location: "Saltillo, MX",
          period: "Mar 2022 – Presente",
          type: "Full-time",
          description:
            "Desarrollo de servicios backend en enfocados en APIs REST y microservicios modulares para el sector de telecomunicaciones. Diseño de soluciones distribuidas para el procesamiento de datos en tiempo real.",
          achievements: [
            "Implementación de seguridad y control de tráfico usando Spring Security y API Gateways.",
            "Despliegue de servicios en contenedores Docker y Kubernetes en entornos operacionales Linux.",
            "Integración de sistemas mediante APIs externas y protocolos de mensajería como MQTT.",
            "Incremento de la visibilidad operativa mediante el diseño de dashboards analíticos en Grafana.",
          ],
        },
        {
          role: "Full Stack Developer",
          company: "SIGMIG",
          location: "Monterrey, México",
          period: "Abr 2020 – Ago 2021",
          type: "Full-time",
          description:
            "Desarrollo y mantenimiento de aplicaciones backend escalables, asegurando la estabilidad del código base y colaborando en equipos bajo metodologías ágiles.",
          achievements: [
            "Desarrollo de sistemas backend eficientes utilizando Java y Python.",
            "Diseño y consumo de APIs REST para facilitar la comunicación fluida entre diversos servicios y plataformas.",
            "Colaboración en ciclos de desarrollo iterativos utilizando metodologías ágiles.",
          ],
        },
        {
          role: "Junior Developer (Prácticas)",
          company: "Innovatech MX",
          location: "Ciudad de México, MX",
          period: "Ene 2019 – May 2019",
          type: "Prácticas",
          description:
            "Primer contacto profesional con desarrollo web. Colaboré en el mantenimiento y mejora de aplicaciones internas, aprendiendo metodologías ágiles y código en equipo.",
          achievements: [
            "Migración de sistema legacy de PHP a Node.js",
            "Mejora de performance del 25% en módulos de reportes",
          ],
        },
      ],
    },
    projects: {
      tag: "// 04. projects",
      title: "Proyectos",
      highlight: "Destacados",
      categories: ["Todos", "Fullstack", "Backend & APIs", "Data & Telecom"],
      viewAll: "Ver todos en GitHub",
      items: [
        {
          title: "CV Tools (AI-Powered Talent Management)",
          description:
            "Plataforma centralizada de gestión de talento construida con Java (Spring Boot) y React con TypeScript. Implementación de autenticación segura vía OAuth2, Spring Security y optimización de tráfico mediante API Gateway.",
        },
        {
          title: "SDCaster Platform",
          description:
            "Desarrollo de APIs REST en Python para algoritmos automatizados de programación de personal. Integración de monitoreo en tiempo real con Grafana y monetización de datos mediante protocolos MQTT. Además del desarrollo de aplicaciones móviles",
        },
        {
          title: "SDSuite Engine",
          description:
            "Motor de procesamiento a gran escala para CDRs de Telecomunicación extraídos vía SFTP. Backend de decodificación construido en Spring Boot, asegurado con JWT y diseñado para enriquecer datos para el frontend.",
        },
        {
          title: "TEC SIP & CDR Zero",
          description:
            "Sistema de mediación de datos para optimizar flujos de distribución de tráfico usando Java. Gestión de inserción masiva de datos en Oracle y validación basada en tokens para registros de llamadas.",
        },
        {
          title: "Sanmina Industrial",
          description:
            "Sistema backend para monitoreo de maquinaria operativa[cite: 60]. Procesamiento de logs del sistema y desarrollo de APIs REST para alimentar herramientas corporativas de análisis de rendimiento[cite: 61].",
        },
        {
          title: "Klinfuels Logistics",
          description:
            "Aplicación web para el monitoreo en tiempo real de logística de transporte, desarrollada utilizando Python (Flask) en el backend y Bootstrap para la interfaz[cite: 59].",
        },
        {
          title: "ALOGIS",
          description:
            "Sistema integral de gestión logística desarrollado como profesional independiente. Permite a clientes crear órdenes de viaje y orquesta el flujo de asignación mediante notificaciones automatizadas por WhatsApp para operadoras y transportistas, con seguimiento en tiempo real.",
        },
      ],
    },
    certificates: {
      tag: "// 05. certificates",
      title: "Certificaciones",
      highlight: "& Logros",
      stats: [
        { value: "6+", label: "Certificaciones activas" },
        { value: "100%", label: "Verificadas" },
        { value: "3", label: "Cloud providers" },
      ],
      verified: "Verificado",
    },
    education: {
      tag: "// 06. education",
      title: "Educación",
      highlight: "& Formación",
      formalLabel: "Educación Formal",
      selfLearnLabel: "Aprendizaje Continuo",
      selfLearnText:
        "Creo firmemente en el aprendizaje autodidacta continuo. Dedico al menos 1 hora diaria a leer documentación, artículos técnicos, papers de investigación y experimentar con nuevas tecnologías.",
      selfLearnHighlight: "aprendizaje autodidacta continuo",
      items: [
        {
          degree: "Ingeniería en  Desarrollo y Gestión de Software",
          institution: "Universidad Tecnológica de Coahuila",
          location: "Ramos Arizpe, Coah",
          period: "2021 – 2022",
          highlights: [
            "Tesis: 'Arquitectura de microservicios para sistemas financieros distribuidos' — Mención honorífica",
            "Proyecto final: Plataforma de gestión académica utilizada por 3,000+ alumnos",
            "Presidente del club de programación competitiva",
          ],
        },
        {
          degree: "Diplomado en Cloud Computing & DevOps",
          institution: "UNAM — Facultad de Ingeniería",
          location: "CDMX, MX",
          period: "2020",
          highlights: [
            "Especialización en AWS, Docker y Kubernetes",
            "Proyecto final: Pipeline CI/CD automatizado para entornos multi-cloud",
          ],
        },
      ],
    },
    github: {
      tag: "// 07. open_source",
      title: "GitHub",
      highlight: "Activity",
      statsLabels: [
        "Commits (2024)",
        "Pull Requests",
        "Stars ganadas",
        "Seguidores",
        "Forks totales",
        "Repos públicos",
      ],
      contributionLabel: "// contribution_graph (1,847 contribuciones)",
      activityLabel: "// actividad_reciente",
      less: "Less",
      more: "More",
      activity: [
        { action: "pushed to", repo: "quantumdb-orm", branch: "main", time: "hace 2h" },
        { action: "merged PR #47 in", repo: "neuralpay-platform", branch: "feature/fraud-ml", time: "hace 5h" },
        { action: "opened issue #128 in", repo: "synapse-gateway", branch: "", time: "hace 1d" },
        { action: "starred", repo: "shadcn/ui", branch: "", time: "hace 2d" },
        { action: "forked", repo: "vercel/next.js", branch: "", time: "hace 3d" },
      ],
    },
    contact: {
      tag: "// 08. contact",
      title: "Hablemos",
      highlight: "de tu proyecto",
      subtitle:
        "¿Tienes un proyecto en mente o buscas un developer? Estoy disponible para oportunidades freelance y posiciones full-time.",
      labels: { email: "Email", phone: "Teléfono", location: "Ubicación" },
      socialTag: "// redes_sociales",
      availableTitle: "Disponible",
      availableText:
        "Actualmente abierto a nuevas oportunidades. Tiempo de respuesta: < 24 horas.",
      form: {
        name: "nombre *",
        namePlaceholder: "Tu nombre",
        email: "email *",
        emailPlaceholder: "tu@email.com",
        subject: "asunto *",
        subjectPlaceholder: "¿En qué puedo ayudarte?",
        message: "mensaje *",
        messagePlaceholder: "Cuéntame sobre tu proyecto...",
        send: "Enviar Mensaje",
        sent: "¡Mensaje enviado!",
      },
    },
    footer: {
      builtWith: "Construido con",
      using: "usando React & TypeScript",
      designedWith: "// designed_with: { creativity: ∞, coffee: true }",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
      cta: "Contact Me",
    },
    hero: {
      badge: "Available for new opportunities",
      greeting: "Hello World!",
      description:
        "Building robust and scalable digital solutions. Passionate about clean software architecture, performance and user experience.",
      viewProjects: "View Projects",
      downloadCV: "Download CV",
      stats: {
        years: "Yrs exp.",
        projects: "Projects",
        technologies: "Technologies",
      },
    },
    about: {
      tag: "// 01. about_me",
      title: "About",
      highlight: "Me",
      p1: "I am a",
      p1Highlight: "Software Engineer",
      p1Rest:
        "focused on Backend and Full-Stack development, with experience designing and building robust, scalable web applications. I specialize in Java, Spring Boot, microservices-based architectures, and designing efficient RESTful APIs.",
      p2: "My approach combines a solid engineering foundation with a passion for",
      p2Highlight: "clean software architecture.",
      p2Rest:
        "I enjoy tackling complex technical challenges, from database management to integrating with the React Frontend ecosystem, transforming problems into elegant and structured solutions.",
      p3: "I am a lifelong learner. When I am not coding, I dedicate my time to exploring new technologies, diving deeper into",
      p3Highlight: "Cloud, DevOps, AI, and Machine Learning",
      p3Rest:
        "and finding ways to make systems faster, more secure, and highly efficient.",
      terminal: {
        role: "Senior Software Engineer",
        location: "Mexico City, MX",
        experience: "5+ years",
        openToWork: "true",
      },
      highlights: [
        {
          title: "Clean Code",
          desc: "Readable, maintainable code following good engineering practices.",
        },
        {
          title: "Architecture",
          desc: "Design of scalable systems oriented to microservices.",
        },
        {
          title: "Full Stack",
          desc: "Full stack mastery from frontend to cloud infrastructure.",
        },
        {
          title: "Performance",
          desc: "Performance optimization and smooth user experiences.",
        },
      ],
      funFacts: {
        tag: "// fun_facts",
        items: [
          { value: "500K+", label: "Lines of code" },
          { value: "98%", label: "Avg uptime" },
          { value: "∞", label: "Cups of coffee" },
        ],
      },
    },
    skills: {
      tag: "// 02. skills",
      title: "Tech",
      highlight: "Stack",
      alsoWith: "// also working with",
    },
    experience: {
      tag: "// 03. experience",
      title: "Work",
      highlight: "Experience",
      items: [
        {
          role: "Software Engineer",
          company: "TXM Global Services S.A. de C.V.",
          location: "Saltillo, MX",
          period: "Mar 2022 – Present",
          type: "Full-time",
          description:
            "Developed backend services focused on REST APIs and modular microservices for the telecommunications sector. Designed distributed solutions for real-time data processing.",
          achievements: [
            "Implemented security and traffic control using Spring Security and API Gateways.",
            "Deployed services in Docker and Kubernetes containers within Linux operational environments.",
            "Integrated systems using external APIs and messaging protocols such as MQTT.",
            "Increased operational visibility by designing analytical dashboards in Grafana.",
          ],
        },
        {
          role: "Full Stack Developer",
          company: "SIGMIG",
          location: "Monterrey, Mexico",
          period: "Apr 2020 – Aug 2021",
          type: "Full-time",
          description:
            "Developed and maintained scalable backend applications, ensuring codebase stability and collaborating with teams under agile methodologies.",
          achievements: [
            "Developed efficient backend systems using Java and Python.",
            "Designed and consumed REST APIs to facilitate seamless communication across various services and platforms.",
            "Collaborated in iterative development cycles using agile methodologies.",
          ],
        },
        {
          role: "Junior Developer (Internship)",
          company: "Innovatech MX",
          location: "Mexico City, MX",
          period: "Jan 2019 – May 2019",
          type: "Internship",
          description:
            "First professional contact with web development. Collaborated on maintenance and improvement of internal applications, learning agile methodologies and team coding.",
          achievements: [
            "Legacy PHP system migration to Node.js",
            "25% performance improvement in reporting modules",
          ],
        },
      ],
    },
    projects: {
      tag: "// 04. projects",
      title: "Featured",
      highlight: "Projects",
      categories: ["Todos", "Fullstack", "Backend & APIs", "Data & Telecom"],
      viewAll: "View all on GitHub",
      items: [
        {
          title: "CV Tools (AI-Powered Talent Management)",
          description:
            "Centralized talent management platform built with Java (Spring Boot) and React with TypeScript. Implemented secure authentication via OAuth2, Spring Security, and traffic optimization using API Gateway.",
        },
        {
          title: "SDCaster Platform",
          description:
            "Development of REST APIs in Python for automated personnel scheduling algorithms. Integrated real-time monitoring with Grafana and data monetization through MQTT protocols. Also included mobile application development.",
        },
        {
          title: "SDSuite Engine",
          description:
            "Large-scale processing engine for Telecom CDRs extracted via SFTP. Decoding backend built with Spring Boot, secured with JWT, and designed to provide data enrichment for the frontend.",
        },
        {
          title: "TEC SIP & CDR Zero",
          description:
            "Data mediation system to optimize traffic distribution flows using Java. Managed high-volume data insertion into Oracle databases and established token-based validation for call records.",
        },
        {
          title: "Sanmina Industrial",
          description:
            "Backend system for monitoring operational machinery[cite: 60]. Processed information from system logs and developed REST APIs to feed internal corporate tools for performance analysis[cite: 61].",
        },
        {
          title: "Klinfuels Logistics",
          description:
            "Web application for real-time monitoring of transport logistics, developed using Python (Flask) on the backend and Bootstrap for the frontend interface[cite: 59].",
        },
        {
          title: "ALOGIS",
          description:
            "Comprehensive logistics management system developed as a freelance professional. Allows clients to create travel orders and orchestrates the assignment flow through automated WhatsApp notifications for operators and carriers, featuring real-time tracking.",
        },
      ],
    },
    certificates: {
      tag: "// 05. certificates",
      title: "Certifications",
      highlight: "& Achievements",
      stats: [
        { value: "6+", label: "Active certifications" },
        { value: "100%", label: "Verified" },
        { value: "3", label: "Cloud providers" },
      ],
      verified: "Verified",
    },
    education: {
      tag: "// 06. education",
      title: "Education",
      highlight: "& Training",
      formalLabel: "Formal Education",
      selfLearnLabel: "Continuous Learning",
      selfLearnText:
        "I firmly believe in continuous self-learning. I dedicate at least 1 hour daily to reading documentation, technical articles, research papers and experimenting with new technologies.",
      selfLearnHighlight: "continuous self-learning",
      items: [
        {
          degree: "Computer Systems Engineering",
          institution: "Instituto Politécnico Nacional",
          location: "Mexico City, MX",
          period: "2015 – 2019",
          highlights: [
            "Thesis: 'Microservices architecture for distributed financial systems' — Honorable mention",
            "Final project: Academic management platform used by 3,000+ students",
            "President of the competitive programming club",
          ],
        },
        {
          degree: "Diploma in Cloud Computing & DevOps",
          institution: "UNAM — Faculty of Engineering",
          location: "CDMX, MX",
          period: "2020",
          highlights: [
            "Specialization in AWS, Docker and Kubernetes",
            "Final project: Automated CI/CD pipeline for multi-cloud environments",
          ],
        },
      ],
    },
    github: {
      tag: "// 07. open_source",
      title: "GitHub",
      highlight: "Activity",
      statsLabels: [
        "Commits (2024)",
        "Pull Requests",
        "Stars earned",
        "Followers",
        "Total forks",
        "Public repos",
      ],
      contributionLabel: "// contribution_graph (1,847 contributions)",
      activityLabel: "// recent_activity",
      less: "Less",
      more: "More",
      activity: [
        { action: "pushed to", repo: "quantumdb-orm", branch: "main", time: "2h ago" },
        { action: "merged PR #47 in", repo: "neuralpay-platform", branch: "feature/fraud-ml", time: "5h ago" },
        { action: "opened issue #128 in", repo: "synapse-gateway", branch: "", time: "1d ago" },
        { action: "starred", repo: "shadcn/ui", branch: "", time: "2d ago" },
        { action: "forked", repo: "vercel/next.js", branch: "", time: "3d ago" },
      ],
    },
    contact: {
      tag: "// 08. contact",
      title: "Let's talk about",
      highlight: "your project",
      subtitle:
        "Have a project in mind or looking for a developer? I'm available for freelance opportunities and full-time positions.",
      labels: { email: "Email", phone: "Phone", location: "Location" },
      socialTag: "// social_networks",
      availableTitle: "Available",
      availableText:
        "Currently open to new opportunities. Response time: < 24 hours.",
      form: {
        name: "name *",
        namePlaceholder: "Your name",
        email: "email *",
        emailPlaceholder: "you@email.com",
        subject: "subject *",
        subjectPlaceholder: "How can I help you?",
        message: "message *",
        messagePlaceholder: "Tell me about your project...",
        send: "Send Message",
        sent: "Message sent!",
      },
    },
    footer: {
      builtWith: "Built with",
      using: "using React & TypeScript",
      designedWith: "// designed_with: { creativity: ∞, coffee: true }",
    },
  },
} as const;

export type Translations = typeof translations.es;

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");
  const t = translations[lang] as Translations;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
