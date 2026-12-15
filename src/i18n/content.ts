export interface Project {
  title: string;
  img: string;
  code?: string;
  link: string;
  tech: string[];
  desc: string;
  modal: string;
}

export interface Experience {
  title: string;
  role: string;
  date: string;
  location: string;
  description: string;
  tech: string[];
}

export interface Credential {
  name: string;
  issuer: string;
  date: string;
  description: string;
  /** Badge artwork; when absent the card shows a generic certificate icon. */
  img?: string;
  /** Public verification URL; when absent the card is not clickable. */
  url?: string;
}

type LocalizedText = { es: string; en: string };

interface CredentialSource extends Omit<Credential, 'description'> {
  description: LocalizedText;
}

export interface Content {
  socials: {
    linkedin: string;
    github: string;
    email: string;
    cv: string;
  };
  hero: {
    title: string;
    tagline: string;
    p1: string;
    p2: string;
    p3: string;
  };
  about: {
    p1: string;
    p2: string;
    p3: string;
  };
  stack: string[];
  projects: Project[];
  experience: Experience[];
  credlyProfile: string;
  credentials: Credential[];
}

const socials = {
  linkedin: 'https://www.linkedin.com/in/omar-diego/',
  github: 'https://github.com/Omar-Diego',
  email: 'omardiegodc@proton.me',
  cv: '/docs/omar-diego-cv.pdf',
};

const credlyProfile = 'https://www.credly.com/users/omar-sebastian-diego-cortes';

// Verified digital credentials from Credly. Each URL points to the unique,
// publicly verifiable badge page (which links to its certificate).
const credlyBadges: CredentialSource[] = [
  {
    name: 'Desarrollo Full Stack',
    issuer: 'Universidad Tecmilenio',
    date: '06/2026',
    description: {
      es: 'Desarrollo web de extremo a extremo: interfaces, APIs, lógica de servidor y bases de datos.',
      en: 'End-to-end web development: interfaces, APIs, server logic, and databases.',
    },
    img: '/badges/desarrollo-full-stack.png',
    url: 'https://www.credly.com/badges/2e127c28-a3a1-4128-90e3-9ba6d1190557/public_url',
  },
  {
    name: 'Fundamentos de DevOps',
    issuer: 'Universidad Tecmilenio',
    date: '06/2026',
    description: {
      es: 'Cultura y prácticas DevOps: integración y entrega continua, automatización y colaboración.',
      en: 'DevOps culture and practices: continuous integration and delivery, automation, and collaboration.',
    },
    img: '/badges/fundamentos-de-devops.png',
    url: 'https://www.credly.com/badges/12395d2a-6d14-4550-a53a-40abc919bb7d/public_url',
  },
  {
    name: 'Gestión de Redes',
    issuer: 'Universidad Tecmilenio',
    date: '06/2026',
    description: {
      es: 'Administración y monitoreo de redes: configuración de dispositivos, protocolos y seguridad.',
      en: 'Network administration and monitoring: device configuration, protocols, and security.',
    },
    img: '/badges/gestion-de-redes.png',
    url: 'https://www.credly.com/badges/18eed810-6356-47fe-887e-c78c9b8340f4/public_url',
  },
  {
    name: 'Certified SOLIDWORKS Design Associate',
    issuer: 'Dassault Systèmes',
    date: '05/2026',
    description: {
      es: 'Modelado paramétrico 3D y diseño de piezas y ensambles en SOLIDWORKS.',
      en: 'Parametric 3D modeling and design of parts and assemblies in SOLIDWORKS.',
    },
    img: '/badges/solidworks-design-associate.png',
    url: 'https://www.credly.com/badges/14893b45-5eb5-43a1-bd8d-6244f9972506/public_url',
  },
  {
    name: 'AWS Academy Graduate — Cloud Operations',
    issuer: 'Amazon Web Services',
    date: '04/2026',
    description: {
      es: 'Operación en la nube de AWS: monitoreo, automatización, redes y gestión de costos.',
      en: 'AWS cloud operations: monitoring, automation, networking, and cost management.',
    },
    img: '/badges/aws-cloud-operations.png',
    url: 'https://www.credly.com/badges/7eeb171e-bd00-4498-a1f6-11b7845341f7/public_url',
  },
  {
    name: 'Networking Basics',
    issuer: 'Cisco',
    date: '02/2026',
    description: {
      es: 'Fundamentos de redes: modelos OSI/TCP-IP, direccionamiento IP y dispositivos de red.',
      en: 'Networking fundamentals: OSI/TCP-IP models, IP addressing, and network devices.',
    },
    img: '/badges/networking-basics.png',
    url: 'https://www.credly.com/badges/5e770dbf-bde6-4f19-bd7e-e77bb62f0947/public_url',
  },
  {
    name: 'Web Development Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: '02/2026',
    description: {
      es: 'Fundamentos del desarrollo web: HTML, CSS y JavaScript.',
      en: 'Web development fundamentals: HTML, CSS, and JavaScript.',
    },
    img: '/badges/web-development-fundamentals.png',
    url: 'https://www.credly.com/badges/2c34bac0-373f-4fc9-acfa-bd993ce292de/public_url',
  },
  {
    name: 'Ciencia de Datos',
    issuer: 'Universidad Tecmilenio',
    date: '01/2026',
    description: {
      es: 'Flujo de trabajo de ciencia de datos: análisis exploratorio, visualización y modelos predictivos.',
      en: 'Data science workflow: exploratory analysis, visualization, and predictive models.',
    },
    img: '/badges/ciencia-de-datos.png',
    url: 'https://www.credly.com/badges/19bcd19e-90f6-4b33-9e6f-391b5525b946/public_url',
  },
  {
    name: 'Computación en la Nube',
    issuer: 'Universidad Tecmilenio',
    date: '01/2026',
    description: {
      es: 'Conceptos de cómputo en la nube: modelos de servicio, despliegue y virtualización.',
      en: 'Cloud computing concepts: service models, deployment, and virtualization.',
    },
    img: '/badges/computacion-en-la-nube.png',
    url: 'https://www.credly.com/badges/15198a84-1665-4776-b936-15616ee28458/public_url',
  },
  {
    name: 'Fundamentos de Programación',
    issuer: 'Universidad Tecmilenio',
    date: '01/2026',
    description: {
      es: 'Lógica de programación: variables, estructuras de control, funciones y algoritmos.',
      en: 'Programming logic: variables, control structures, functions, and algorithms.',
    },
    img: '/badges/fundamentos-de-programacion.png',
    url: 'https://www.credly.com/badges/89184148-c520-4112-8f51-76d1bbe4d5ff/public_url',
  },
  {
    name: 'Inglés Intermedio Alto',
    issuer: 'Universidad Tecmilenio',
    date: '01/2026',
    description: {
      es: 'Competencia en inglés nivel B2: comprensión y comunicación en contextos profesionales.',
      en: 'B2-level English proficiency: comprehension and communication in professional contexts.',
    },
    img: '/badges/ingles-intermedio-alto.png',
    url: 'https://www.credly.com/badges/fe9c6ef0-01ec-415f-82b6-19e526e04d95/public_url',
  },
  {
    name: 'Probabilidad y Estadística para la Ciencia de Datos',
    issuer: 'Universidad Tecmilenio',
    date: '01/2026',
    description: {
      es: 'Estadística aplicada: probabilidad, distribuciones e inferencia para el análisis de datos.',
      en: 'Applied statistics: probability, distributions, and inference for data analysis.',
    },
    img: '/badges/probabilidad-y-estadistica.png',
    url: 'https://www.credly.com/badges/6d4f70d0-a4cb-4fcc-954c-64b2a4e55145/public_url',
  },
  {
    name: 'Programación Orientada a Objetos',
    issuer: 'Universidad Tecmilenio',
    date: '01/2026',
    description: {
      es: 'Diseño con POO: clases, herencia, polimorfismo y encapsulamiento.',
      en: 'OOP design: classes, inheritance, polymorphism, and encapsulation.',
    },
    img: '/badges/programacion-orientada-a-objetos.png',
    url: 'https://www.credly.com/badges/abb46e74-11c4-40b7-85b6-6a58f06d5d31/public_url',
  },
  {
    name: 'Sistemas Operativos',
    issuer: 'Universidad Tecmilenio',
    date: '01/2026',
    description: {
      es: 'Fundamentos de sistemas operativos: procesos, memoria, sistemas de archivos y concurrencia.',
      en: 'Operating system fundamentals: processes, memory, file systems, and concurrency.',
    },
    img: '/badges/sistemas-operativos.png',
    url: 'https://www.credly.com/badges/4247d1bb-994c-4893-830a-7c1cad2f8e53/public_url',
  },
  {
    name: 'Metodologías Ágiles',
    issuer: 'Universidad Tecmilenio',
    date: '12/2025',
    description: {
      es: 'Marcos ágiles: Scrum, Kanban y gestión iterativa de proyectos.',
      en: 'Agile frameworks: Scrum, Kanban, and iterative project management.',
    },
    img: '/badges/metodologias-agiles.png',
    url: 'https://www.credly.com/badges/07e54783-ed24-4d3b-8278-dc456a4c3aa0/public_url',
  },
  {
    name: 'Bases de Datos',
    issuer: 'Universidad Tecmilenio',
    date: '10/2025',
    description: {
      es: 'Diseño y consulta de bases de datos relacionales con SQL y modelado entidad-relación.',
      en: 'Relational database design and querying with SQL and entity-relationship modeling.',
    },
    img: '/badges/bases-de-datos.png',
    url: 'https://www.credly.com/badges/a1a4a289-f67e-4fa5-9ec4-48dba4ef9d91/public_url',
  },
  {
    name: 'Estructura de Datos',
    issuer: 'Universidad Tecmilenio',
    date: '10/2025',
    description: {
      es: 'Estructuras de datos y algoritmos: listas, árboles, grafos y análisis de complejidad.',
      en: 'Data structures and algorithms: lists, trees, graphs, and complexity analysis.',
    },
    img: '/badges/estructura-de-datos.png',
    url: 'https://www.credly.com/badges/a696b963-ebb3-419f-9846-fdcb5085053d/public_url',
  },
  {
    name: 'Introduction to Data Science',
    issuer: 'Cisco',
    date: '04/2025',
    description: {
      es: 'Introducción a los conceptos y el flujo de trabajo de la ciencia de datos.',
      en: 'Introduction to data science concepts and workflow.',
    },
    img: '/badges/introduction-to-data-science.png',
    url: 'https://www.credly.com/badges/ff89e372-0e01-4ce9-9914-edddf820b7a3/public_url',
  },
  {
    name: 'Python Essentials 1',
    issuer: 'Cisco',
    date: '09/2024',
    description: {
      es: 'Fundamentos de Python: sintaxis, tipos de datos, estructuras de control y funciones.',
      en: 'Python fundamentals: syntax, data types, control structures, and functions.',
    },
    img: '/badges/python-essentials-1.png',
    url: 'https://www.credly.com/badges/4c485639-c006-443a-bbeb-a593bbedfcfc/public_url',
  },
  {
    name: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'Amazon Web Services',
    date: '09/2024',
    description: {
      es: 'Conceptos fundamentales de la nube de AWS: cómputo, almacenamiento, redes y precios.',
      en: 'Core AWS cloud concepts: compute, storage, networking, and pricing.',
    },
    img: '/badges/aws-cloud-foundations.png',
    url: 'https://www.credly.com/badges/b5c314dc-cbc7-4365-b346-ad296dab574f/public_url',
  },
];

// Certifications without a Credly badge. No public verification URL on file, so
// their cards render with a generic certificate icon and are not clickable.
const otherCertifications: CredentialSource[] = [
  {
    name: 'Java Fundamentals',
    issuer: 'Oracle Academy',
    date: '03/2025',
    description: {
      es: 'Fundamentos de Java y programación orientada a objetos.',
      en: 'Java fundamentals and object-oriented programming.',
    },
  },
  {
    name: 'Red Hat System Administration I (RH124)',
    issuer: 'Red Hat',
    date: '03/2025',
    description: {
      es: 'Administración de sistemas Linux: línea de comandos, usuarios, procesos y servicios.',
      en: 'Linux system administration: command line, users, processes, and services.',
    },
  },
  {
    name: 'IT Security Foundations: Operating System Security',
    issuer: 'LinkedIn Learning',
    date: '02/2025',
    description: {
      es: 'Fundamentos de seguridad en sistemas operativos: control de acceso, permisos y hardening.',
      en: 'Operating system security fundamentals: access control, permissions, and hardening.',
    },
  },
];

// MM/YYYY -> sortable integer (YYYYMM), newest first.
const byDateDesc = (a: Credential, b: Credential) => {
  const key = (d: string) => {
    const [m, y] = d.split('/');
    return Number(y) * 100 + Number(m);
  };
  return key(b.date) - key(a.date);
};

const buildCredentials = (lang: 'es' | 'en'): Credential[] =>
  [...credlyBadges, ...otherCertifications]
    .map(({ description, ...rest }) => ({ ...rest, description: description[lang] }))
    .sort(byDateDesc);

export const content: Record<'es' | 'en', Content> = {
  es: {
    socials,
    hero: {
      title: "Hola, soy Omar",
      tagline: 'Desarrollador Web y de Software',
      p1: 'Estudiante de Ingeniería en Desarrollo de Software en Universidad Tecmilenio (6.º semestre) e Intern de Soporte IT en AUMOVIO, enfocado en desarrollo web, infraestructura en la nube y automatización práctica de procesos.',
      p2: 'Construyo con React, Next.js, TypeScript, Astro, Kotlin, React Native y Python, con experiencia real en producción en CI/CD, APIs Web3, automatización interna y administración de servidores.',
      p3: 'Finalista mundial de STEM Racing (F1 in Schools). Abierto a oportunidades en desarrollo de software, web o nube — hablemos.',
    },
    about: {
      p1: 'Estudiante de Ingeniería en Desarrollo de Software ingresando a 6.º semestre en Universidad Tecmilenio (graduación estimada mayo 2028), enfocado en desarrollo web y móvil, infraestructura en la nube y automatización práctica de procesos. Actualmente trabajo como Intern de Soporte a Usuarios IT en AUMOVIO, donde resuelvo incidencias L1/L2, remedio cumplimiento de equipos en CrowdStrike, BitLocker y LAPS, y desarrollo herramientas internas en Python/Qt para agilizar operaciones.',
      p2: 'Anteriormente trabajé más de un año en Latin Link administrando infraestructura VPS y cPanel (~99.9% de disponibilidad), pipelines CI/CD en Vercel y GitHub, nodos blockchain en Songbird y Flare e integraciones Web3 (OpenOcean, Reown, CoinMarketCap, Zerion, Upstash), asumiendo el rol de Tech Lead para entregar en producción una funcionalidad de pagos blockchain en un plazo ajustado de 4 semanas.',
      p3: 'Mi stack abarca React, Next.js, TypeScript, Astro, Kotlin, React Native, Python, Java, PostgreSQL, AWS y Linux (Red Hat), junto con un gusto constante por el diseño mecánico y modelado 3D (Certified SOLIDWORKS Associate). Fuera de la ingeniería diaria, lideré a Hawk Racing al 1.er lugar nacional en México en STEM Racing (F1 in Schools) rumbo al Mundial, y presidí la Sociedad Estudiantil de Ingeniería en Desarrollo de Software (IDS).',
    },
    stack: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Astro',
      'Tailwind CSS',
      'HTML & CSS',
      'Kotlin',
      'Jetpack Compose',
      'React Native',
      'Python (Qt / Automatización)',
      'Java (POO)',
      'PostgreSQL / SQL',
      'AWS (EC2, S3, IAM)',
      'Cloudflare',
      'Vercel & CI/CD',
      'VPS & cPanel',
      'Linux (Red Hat)',
      'Git & GitHub',
      'Active Directory & BMC',
      'CrowdStrike / BitLocker / LAPS',
      'Redes (Cisco)',
      'SOLIDWORKS (CSWA)',
      'Inglés (B2)',
      'Liderazgo técnico',
    ],
    projects: [
      {
        title: 'EmDash Demo',
        img: '/gallery/emdash-sis.webp',
        link: 'https://emdash-demo.osdc.cloud/',
        tech: ['Astro', 'EmDash CMS', 'Cloudflare', 'GSAP', 'ScrollTrigger', 'Lenis', 'React', 'Tailwind CSS'],
        desc: 'Landing page demo de un curso en línea ("Pauta") para mostrar Cloudflare como CMS con EmDash y animaciones con GSAP. Sin funcionalidad real; el contenido es de muestra. Repositorio privado.',
        modal:
          'Landing page de demostración para un curso ficticio de diseño web, construida con Astro 7 renderizado en servidor sobre Cloudflare y EmDash como CMS, de modo que el cliente edita los campos acordados desde un panel de administración. Su objetivo es mostrar la integración de Cloudflare como CMS y el uso de animaciones con GSAP y ScrollTrigger, junto con scroll suave con Lenis y estilos con Tailwind CSS. No tiene funcionalidad real: nombres, precios, fechas y contacto son datos de muestra. Repositorio privado; el enlace lleva al sitio desplegado.',
      },
      {
        title: 'Lumina',
        img: '/gallery/lumina.webp',
        code: 'https://github.com/Omar-Diego/Lumina',
        link: 'https://luminadocs.osdc.cloud/',
        tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'Better Auth', 'PostgreSQL', 'Vitest', 'Astro Starlight'],
        desc: 'Plataforma web de tutorías presenciales que conecta estudiantes con tutores verificados: búsqueda por materia, reserva de franjas y reseñas. El enlace lleva a la documentación oficial.',
        modal:
          'Lumina es una plataforma de gestión de tutorías presenciales construida con Next.js 16 (App Router), React 19 y Tailwind CSS v4 con shadcn/ui. Los estudiantes buscan tutores por materia, consultan su disponibilidad, reservan una franja y valoran la sesión; los tutores publican su perfil y sus horarios; y un administrador verifica cada perfil antes de que aparezca en la búsqueda. La autenticación con roles usa Better Auth sobre PostgreSQL, y la lógica crítica se prueba con Vitest. Su sistema de diseño está documentado en DESIGN.md y parte del prototipo en Figma. La documentación —requerimientos, metodología Scrum, arquitectura monolítica, diagramas UML y prototipado— es un sitio propio hecho con Astro Starlight; el enlace lleva a esa documentación y la app funciona en lumina.osdc.cloud.',
      },
      {
        title: 'MD Planeación Patrimonial',
        img: '/gallery/md-planeacion-patrimonial.webp',
        link: 'https://md-planeacion-patrimonial.vercel.app/',
        tech: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Content Collections', 'Vercel'],
        desc: 'Sitio web para un consultor patrimonial: soluciones de seguros, diagnóstico de riesgo de 2 minutos, blog informativo y contacto directo por WhatsApp. Repositorio privado.',
        modal:
          'Sitio comercial para MD Planeación Patrimonial, la práctica de asesoría en seguros y planeación patrimonial de Miguel Diego. Construido con Astro y React (islas interactivas) y Tailwind CSS, incluye un carrusel principal, secciones de soluciones (vida, gastos médicos mayores, retiro, plan educativo y ahorro), una evaluación de riesgo gratuita de 2 minutos, un asistente de chat con acceso directo a WhatsApp, y un blog gestionado con Content Collections de Astro. Cuenta con un sistema de diseño propio de esquinas rectas documentado en DESIGN.md, imágenes optimizadas y despliegue en Vercel. Repositorio privado; el enlace lleva al sitio en producción.',
      },
      {
        title: 'Racing Cards',
        img: '/gallery/racing-cards.webp',
        link: 'https://racingcards.osdc.cloud/',
        tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room'],
        desc: 'App Android nativa de cartas coleccionables de coches de carreras, con creación de cartas estilo "gacha", ficha técnica y niveles de rareza. Repositorio privado; el enlace lleva a la documentación oficial.',
        modal:
          'Racing Cards es una app Android 100% Jetpack Compose (sin XML ni Fragments) construida alrededor de una colección de cartas coleccionables de coches de carreras. Al crear una carta, sus estadísticas se revelan con una animación tipo "slot machine" y quedan clasificadas por nivel de rareza (S–D). Cuenta con tres pantallas —Gallery, Details y Edit— navegables desde una barra inferior, persistencia local con Room, y un sistema de diseño "dark-native" propio basado en Material 3. Repositorio privado; el enlace lleva a la documentación técnica oficial del proyecto.',
      },
      {
        title: '¿Dios existe?',
        img: '/gallery/blog-religioso.webp',
        link: 'https://isajuablog.osdc.cloud/',
        tech: ['Astro', 'React', 'TypeScript', 'Keystatic CMS', 'Supabase', 'Tailwind CSS', 'Vercel'],
        desc: 'Blog personal que explora, a través de experiencia personal, entrevistas, reseñas y ensayos, si Dios existe o es una defensa que construimos frente a lo incierto.',
        modal:
          'Blog editorial construido con Astro y TypeScript, con contenido (introducción, desarrollo y conclusión) gestionado vía Keystatic CMS y comentarios de lectores almacenados en Supabase/PostgreSQL. Incluye secciones de artículos, entrevistas y reseñas de libros, música y cine organizadas en torno a la pregunta central del proyecto, con animaciones en React/Framer Motion y despliegue en Vercel. Repositorio privado; el enlace lleva al sitio en producción.',
      },
      {
        title: 'Finanzas 3000',
        img: '/gallery/finanzas-3000.webp',
        code: 'https://github.com/Omar-Diego/ProyectoGastos',
        link: 'https://finanzaspersonales.osdc.cloud/',
        tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room', 'Navigation Compose', 'Coroutines'],
        desc: 'App Android para registrar un gasto en segundos y ver de un vistazo cuánto se ha gastado en el mes, con gráficas de ingresos vs. gastos y desglose por categoría. Proyecto en equipo (5 personas) para la materia de Aplicaciones Móviles.',
        modal:
          'Finanzas 3000 es una app de finanzas personales construida con Kotlin, Jetpack Compose y arquitectura MVVM sobre una base de datos Room. La pantalla de Resumen muestra el balance del mes, su variación contra el mes anterior, una gráfica de barras de ingresos vs. gastos de los últimos 6 meses y una gráfica de dona por categoría. El Registro usa un teclado numérico propio y un flujo de dos pasos (monto → categoría) para capturar movimientos en segundos, y el Historial permite filtrar y agrupar por mes. Proyecto colaborativo de 5 personas (desarrollo y diseño) para la materia de Aplicaciones Móviles; el enlace lleva a la documentación oficial del proyecto.',
      },
      {
        title: 'Latin Link',
        img: '/gallery/latinlink.webp',
        link: 'https://www.latin-link.net/',
        tech: ['Next.js 16', 'React', 'TypeScript', 'Tailwind CSS', 'next-intl', 'Supabase', 'Vercel'],
        desc: 'Plataforma Web3 de Latin Link, el primer FTSO y DEX de Latinoamérica en Flare Network. Proyecto privado de la empresa: prácticamente todo el desarrollo del sitio fue mío.',
        modal:
          'Latin Link es una plataforma DeFi construida con Next.js 16 y TypeScript que ofrece un agregador de swaps no-custodial (vía OpenOcean), un dashboard de delegación de tokens FLR/SGB con estadísticas en tiempo real, y contenido educativo sobre el ecosistema Flare, disponible en español, inglés y portugués con next-intl. Es el repositorio privado de la empresa donde trabajé como IT Trainee, y desarrollé prácticamente la totalidad del frontend y las rutas de API que consumen los datos de FTSO, precios y delegación.',
      },
      {
        title: 'Colegio Guadiana',
        img: '/gallery/colegio-guadiana.webp',
        link: 'https://www.colegio-guadiana.mx/',
        tech: ['Next.js', 'TypeScript', 'Payload CMS', 'PostgreSQL', 'Supabase', 'Cloudinary', 'Tailwind CSS'],
        desc: 'Sitio web institucional para un colegio, con panel de administración de contenido vía Payload CMS. Proyecto privado para un cliente.',
        modal:
          'Sitio institucional construido con Next.js y TypeScript, con Payload CMS como backend de administración de contenido sobre PostgreSQL (Supabase). El equipo del colegio puede editar niveles educativos, calendario (FullCalendar) y avisos sin tocar código, con imágenes gestionadas vía Cloudinary y notificaciones por correo con Resend. Repositorio privado por tratarse de un proyecto para un cliente; el sitio en producción está disponible en la URL de la demo.',
      },
      {
        title: 'A La Reja',
        img: '/gallery/a-la-reja.webp',
        code: 'https://github.com/Omar-Diego/a-la-reja',
        link: 'https://a-la-reja.vercel.app/',
        tech: ['Next.js', 'React', 'TypeScript', 'Express', 'MySQL', 'NextAuth.js', 'Tailwind CSS', 'Docker'],
        desc: 'Aplicación web full-stack para reservar canchas de pádel, con autenticación de usuarios, gestión de reservaciones y un panel de administración con visibilidad global.',
        modal:
          'A La Reja es un sistema de reservación de canchas de pádel construido con una arquitectura de tres capas: frontend en Next.js/React, API REST en Express y base de datos MySQL. Los usuarios pueden explorar canchas disponibles, reservar y cancelar horarios, mientras que los administradores cuentan con una interfaz separada para gestionar reservaciones, usuarios y canchas. Incluye autenticación con NextAuth.js, notificaciones por correo y despliegue containerizado con Docker.',
      },
      {
        title: 'Santander Fiesta Awards',
        img: '/gallery/santander-fiesta-awards.webp',
        code: 'https://github.com/Omar-Diego/SantanderFiestaAwards',
        link: 'https://github.com/Omar-Diego/SantanderFiestaAwards',
        tech: ['Expo', 'React Native', 'TypeScript', 'Firebase Firestore'],
        desc: 'App Android para llevar el control de gastos compartidos de una tarjeta Santander Fiesta Awards entre 2 personas, con sincronización en tiempo real y sin necesidad de cuentas.',
        modal:
          'Aplicación móvil construida con Expo y React Native para que dos personas lleven juntas el control de los gastos de una tarjeta de crédito compartida. No requiere login: basta un código de grupo de 16 caracteres compartido por WhatsApp para vincular ambos dispositivos, que se sincronizan en tiempo real vía Firebase Firestore. Incluye dashboard con balance y disponible por período, registro y edición de gastos, presupuesto mensual con fecha de corte, y una interfaz dark mode estilo banca.',
      },
    ],
    experience: [
      {
        title: 'IT User Support Intern',
        role: 'AUMOVIO',
        date: '10/2026 – Presente',
        location: 'Querétaro — Presencial',
        description:
          'Automaticé la baja de activos de TI durante el cierre de sitio creando una herramienta de escritorio en Python y Qt que cruza y elimina equipos en Active Directory y BMC mediante automatización con Edge, generando capturas de auditoría y reduciendo el tiempo en AD de ~3 minutos a ~10 segundos por unidad. Reduje incidencias de cumplimiento en DS Client Health en ~74% (de 147 a ≤38 equipos) coordinando remediaciones de CrowdStrike, BitLocker y LAPS con usuarios finales, y resolví bloqueos masivos por la actualización Windows 11 25H2 mediante soporte en sitio, recuperación de SO y gestión de inventario junto con tickets diarios L1/L2.',
        tech: ['Python', 'Qt', 'Active Directory', 'BMC', 'CrowdStrike', 'BitLocker', 'LAPS', 'Soporte IT'],
      },
      {
        title: 'Tech Lead (Contrato por proyecto)',
        role: 'Latin Link',
        date: '09/2026',
        location: 'Querétaro — Remoto',
        description:
          'Entregué en producción una funcionalidad de pagos blockchain en un plazo ajustado de 4 semanas liderando a un equipo de dos desarrolladores desde la arquitectura hasta el despliegue. Aceleré la integración de APIs y contratos inteligentes traduciendo documentación técnica de terceros en tareas accionables de sprint, logrando cero errores críticos tras el lanzamiento mediante pruebas y coordinación de release.',
        tech: ['Liderazgo técnico', 'Blockchain', 'Integración de APIs', 'Contratos inteligentes', 'Gestión de proyectos'],
      },
      {
        title: 'Information Technology Trainee',
        role: 'Latin Link',
        date: '07/2025 – 08/2026',
        location: 'Querétaro — Remoto',
        description:
          'Mantuve ~99.9% de disponibilidad en servidores VPS y cPanel automatizando respaldos y configurando DNS, SSL/TLS y protocolos de autenticación de correo (SPF, DKIM, DMARC). Reduje fricción y errores en despliegues frontend gestionando flujos en GitHub y pipelines CI/CD en Vercel. Optimicé la estabilidad de nodos en Songbird y Flare junto con APIs Web3 (OpenOcean, Reown, CoinMarketCap, Zerion, Upstash), e implementé seguimiento de eventos y embudos en Google Analytics 4 (GA4) y PostHog resolviendo incidencias críticas en producción.',
        tech: ['VPS', 'cPanel', 'SPF/DKIM/DMARC', 'SSL/TLS', 'GitHub', 'CI/CD', 'Vercel', 'Web3', 'GA4', 'PostHog'],
      },
      {
        title: 'Presidente — Sociedad Estudiantil de IDS',
        role: 'Universidad Tecmilenio',
        date: '08/2025 – 05/2026',
        location: 'Querétaro — Presencial',
        description:
          'Dirigí la representación estudiantil de Ingeniería en Desarrollo de Software, organizando talleres técnicos, pláticas con industria y eventos de preparación profesional para más de 30 estudiantes. Impulsé la integración entre generaciones con iniciativas académicas, deportivas y recreativas enfocadas en el bienestar y la retención estudiantil.',
        tech: ['Liderazgo', 'Organización de eventos', 'Comunicación', 'Comunidad'],
      },
      {
        title: 'Líder de Ingeniería — Hawk Racing (F1 in Schools / STEM Racing)',
        role: 'Universidad Tecmilenio',
        date: '08/2021 – 05/2025',
        location: 'Querétaro — Presencial',
        description:
          'Lideré a un equipo multidisciplinario de ingeniería para ganar el 1.er lugar nacional en México, clasificando para representar al país en el Mundial de F1 in Schools. Obtuve el premio regional al Mejor Desarrollo de Ingeniería dirigiendo optimización aerodinámica (CFD), manufactura CNC de precisión y diseño CAD bajo reglamento FIA/F1 in Schools, y mentoré a las generaciones 2024–2025 en CAD/CAM, gestión de proyectos y patrocinios.',
        tech: ['SOLIDWORKS', 'CAD/CAM', 'CFD', 'Manufactura CNC', 'Gestión de proyectos', 'Liderazgo de equipos'],
      },
      {
        title: 'Asistente Web y Técnico',
        role: 'Miguel Diego, Organizador de Espacios',
        date: '2022 – 2024',
        location: 'Querétaro — Presencial',
        description:
          'Desarrollé y lancé desde cero el sitio web corporativo con arquitectura de SEO técnico y local para captar tráfico orgánico. Automaticé la calificación de prospectos conectando Facebook con un bot de WhatsApp (reduciendo tiempos de respuesta de horas a segundos), creé flujos automatizados de listas de materiales (BOM) y despiece en PolyBoard, y generé renders 3D para presentaciones a clientes.',
        tech: ['Desarrollo Web', 'SEO Técnico', 'Automatización WhatsApp', 'PolyBoard', 'Renderizado 3D', 'SOLIDWORKS'],
      },
    ],
    credlyProfile,
    credentials: buildCredentials('es'),
  },
  en: {
    socials,
    hero: {
      title: "Hi, I'm Omar",
      tagline: 'Software & Web Developer',
      p1: 'Software Development Engineering student at Universidad Tecmilenio (6th semester) and IT Support Intern at AUMOVIO, focused on web development, cloud infrastructure, and practical process automation.',
      p2: 'I build with React, Next.js, TypeScript, Astro, Kotlin, React Native, and Python — backed by production experience in CI/CD, Web3 APIs, internal automation tools, and server administration.',
      p3: "STEM Racing (F1 in Schools) World Finalist. Open to software, web, or cloud engineering roles — let's talk.",
    },
    about: {
      p1: 'Software Development Engineering student entering my 6th semester at Universidad Tecmilenio (expected May 2028), focused on web and mobile development, cloud infrastructure, and practical process automation. I currently work as an IT User Support Intern at AUMOVIO, where I resolve L1/L2 technical incidents, remediate endpoint compliance across CrowdStrike, BitLocker, and LAPS, and build lightweight Python/Qt internal tools to streamline operations.',
      p2: 'Previously, I spent over a year at Latin Link managing VPS and cPanel infrastructure (~99.9% uptime), CI/CD pipelines on Vercel and GitHub, Songbird/Flare blockchain nodes, and Web3 API integrations (OpenOcean, Reown, CoinMarketCap, Zerion, Upstash), stepping up as Tech Lead to deliver a production blockchain payment feature on a tight four-week schedule.',
      p3: "My core stack spans React, Next.js, TypeScript, Astro, Kotlin, React Native, Python, Java, PostgreSQL, AWS, and Linux (Red Hat), alongside a lasting passion for 3D mechanical design and CAD (Certified SOLIDWORKS Associate). Outside of day-to-day engineering, I led Hawk Racing to 1st Place Nationally in Mexico at STEM Racing (F1 in Schools), representing the country at the World Finals, and served as President of my university's Software Engineering Student Society (IDS).",
    },
    stack: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Astro',
      'Tailwind CSS',
      'HTML & CSS',
      'Kotlin',
      'Jetpack Compose',
      'React Native',
      'Python (Qt / Automation)',
      'Java (OOP)',
      'PostgreSQL / SQL',
      'AWS (EC2, S3, IAM)',
      'Cloudflare',
      'Vercel & CI/CD',
      'VPS & cPanel',
      'Linux (Red Hat)',
      'Git & GitHub',
      'Active Directory & BMC',
      'CrowdStrike / BitLocker / LAPS',
      'Networking (Cisco)',
      'SOLIDWORKS (CSWA)',
      'English (B2)',
      'Technical Leadership',
    ],
    projects: [
      {
        title: 'EmDash Demo',
        img: '/gallery/emdash-sis.webp',
        link: 'https://emdash-demo.osdc.cloud/',
        tech: ['Astro', 'EmDash CMS', 'Cloudflare', 'GSAP', 'ScrollTrigger', 'Lenis', 'React', 'Tailwind CSS'],
        desc: 'Demo landing page for an online course ("Pauta") showcasing Cloudflare as a CMS through EmDash, with GSAP animations. No real functionality; content is sample data. Private repository.',
        modal:
          "Demo landing page for a fictional web design course, built with server-rendered Astro 7 on Cloudflare and EmDash as the CMS, so the client edits the agreed fields from an admin panel. Its purpose is to showcase Cloudflare as a CMS and GSAP/ScrollTrigger animations, along with smooth scrolling via Lenis and Tailwind CSS styling. It has no real functionality: names, prices, dates, and contact details are sample data. Private repository; the link goes to the deployed site.",
      },
      {
        title: 'Lumina',
        img: '/gallery/lumina.webp',
        code: 'https://github.com/Omar-Diego/Lumina',
        link: 'https://luminadocs.osdc.cloud/',
        tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'Better Auth', 'PostgreSQL', 'Vitest', 'Astro Starlight'],
        desc: 'Web platform for in-person tutoring that connects students with verified tutors: search by subject, time-slot booking, and reviews. The link goes to the official documentation.',
        modal:
          "Lumina is an in-person tutoring management platform built with Next.js 16 (App Router), React 19, and Tailwind CSS v4 with shadcn/ui. Students search for tutors by subject, check availability, book a time slot, and rate the session; tutors publish their profile and schedule; and an administrator verifies each profile before it appears in search. Role-based authentication uses Better Auth on PostgreSQL, and critical logic is covered with Vitest. Its design system is documented in DESIGN.md and derives from the Figma prototype. The documentation — requirements, Scrum methodology, monolithic architecture, UML diagrams, and prototyping — is its own site built with Astro Starlight; the link goes to that documentation, and the app runs at lumina.osdc.cloud.",
      },
      {
        title: 'MD Planeación Patrimonial',
        img: '/gallery/md-planeacion-patrimonial.webp',
        link: 'https://md-planeacion-patrimonial.vercel.app/',
        tech: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Content Collections', 'Vercel'],
        desc: 'Website for a wealth-planning consultant: insurance solutions, a 2-minute risk assessment, an informational blog, and direct WhatsApp contact. Private repository.',
        modal:
          "Commercial site for MD Planeación Patrimonial, Miguel Diego's insurance advisory and wealth-planning practice. Built with Astro and React (interactive islands) and Tailwind CSS, it includes a hero carousel, solution sections (life, major medical expenses, retirement, education plan, and savings), a free 2-minute risk assessment, a chat assistant with direct WhatsApp access, and a blog managed with Astro Content Collections. It has its own square-cornered design system documented in DESIGN.md, optimized images, and Vercel deployment. Private repository; the link goes to the live site.",
      },
      {
        title: 'Racing Cards',
        img: '/gallery/racing-cards.webp',
        link: 'https://racingcards.osdc.cloud/',
        tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room'],
        desc: 'Native Android app for collecting racing-car trading cards, with "gacha"-style card creation, a technical spec sheet, and rarity tiers. Private repository; the link goes to the official documentation.',
        modal:
          'Racing Cards is a 100% Jetpack Compose Android app (no XML, no Fragments) built around a collection of racing-car trading cards. Creating a card reveals its stats through a "slot machine" style animation and classifies it into a rarity tier (S–D). It has three screens — Gallery, Details, and Edit — navigated from a bottom bar, local persistence with Room, and a custom "dark-native" design system built on Material 3. Private repository; the link goes to the project\'s official technical documentation.',
      },
      {
        title: '¿Dios existe?',
        img: '/gallery/blog-religioso.webp',
        link: 'https://isajuablog.osdc.cloud/',
        tech: ['Astro', 'React', 'TypeScript', 'Keystatic CMS', 'Supabase', 'Tailwind CSS', 'Vercel'],
        desc: "Personal blog exploring, through personal experience, interviews, reviews, and essays, whether God exists or is a defense we build against uncertainty.",
        modal:
          "Editorial blog built with Astro and TypeScript, with its content (introduction, development, and conclusion) managed via Keystatic CMS and reader comments stored in Supabase/PostgreSQL. It includes articles, interviews, and book, music, and film reviews organized around the project's central question, with React/Framer Motion animations and deployment on Vercel. Private repository; the link goes to the live site.",
      },
      {
        title: 'Finanzas 3000',
        img: '/gallery/finanzas-3000.webp',
        code: 'https://github.com/Omar-Diego/ProyectoGastos',
        link: 'https://finanzaspersonales.osdc.cloud/',
        tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room', 'Navigation Compose', 'Coroutines'],
        desc: 'Android app for logging an expense in seconds and seeing at a glance how much you\'ve spent this month, with income-vs-expense charts and a per-category breakdown. Built as a 5-person team project for a Mobile Applications course.',
        modal:
          "Finanzas 3000 is a personal finance app built with Kotlin, Jetpack Compose, and MVVM architecture on top of a Room database. The Summary screen shows the month's balance, its change versus the prior month, a 6-month income-vs-expense bar chart, and a per-category donut chart. Registration uses a custom numeric keypad and a two-step flow (amount → category) to log movements in seconds, and History supports filtering and grouping by month. A 5-person team project (development and design) for a Mobile Applications course; the link goes to the project's official documentation.",
      },
      {
        title: 'Latin Link',
        img: '/gallery/latinlink.webp',
        link: 'https://www.latin-link.net/',
        tech: ['Next.js 16', 'React', 'TypeScript', 'Tailwind CSS', 'next-intl', 'Supabase', 'Vercel'],
        desc: "Web3 platform for Latin Link, Latin America's first FTSO and DEX on the Flare Network. Private company project: I built practically the entire site myself.",
        modal:
          "Latin Link is a DeFi platform built with Next.js 16 and TypeScript, featuring a non-custodial swap aggregator (via OpenOcean), a FLR/SGB token delegation dashboard with real-time stats, and educational content on the Flare ecosystem, available in Spanish, English, and Portuguese via next-intl. It's the private repository of the company where I worked as an IT Trainee, and I developed practically the entire frontend and the API routes that consume FTSO, price, and delegation data.",
      },
      {
        title: 'Colegio Guadiana',
        img: '/gallery/colegio-guadiana.webp',
        link: 'https://www.colegio-guadiana.mx/',
        tech: ['Next.js', 'TypeScript', 'Payload CMS', 'PostgreSQL', 'Supabase', 'Cloudinary', 'Tailwind CSS'],
        desc: 'Institutional website for a school, with a content admin panel via Payload CMS. Private project built for a client.',
        modal:
          "Institutional site built with Next.js and TypeScript, with Payload CMS as the content-management backend on top of PostgreSQL (Supabase). The school's staff can edit education levels, the calendar (FullCalendar), and announcements without touching code, with images managed via Cloudinary and email notifications through Resend. The repository is private since it's a client project; the live site is available at the demo URL.",
      },
      {
        title: 'A La Reja',
        img: '/gallery/a-la-reja.webp',
        code: 'https://github.com/Omar-Diego/a-la-reja',
        link: 'https://a-la-reja.vercel.app/',
        tech: ['Next.js', 'React', 'TypeScript', 'Express', 'MySQL', 'NextAuth.js', 'Tailwind CSS', 'Docker'],
        desc: 'Full-stack web app for booking padel courts, with user authentication, reservation management, and an admin panel with global visibility.',
        modal:
          'A La Reja is a padel court reservation system built with a three-layer architecture: a Next.js/React frontend, an Express REST API, and a MySQL database. Users can browse available courts, book and cancel time slots, while admins get a separate interface to manage reservations, users, and courts. It includes NextAuth.js authentication, email notifications, and containerized deployment with Docker.',
      },
      {
        title: 'Santander Fiesta Awards',
        img: '/gallery/santander-fiesta-awards.webp',
        code: 'https://github.com/Omar-Diego/SantanderFiestaAwards',
        link: 'https://github.com/Omar-Diego/SantanderFiestaAwards',
        tech: ['Expo', 'React Native', 'TypeScript', 'Firebase Firestore'],
        desc: 'Android app for tracking shared expenses on a Santander Fiesta Awards card between 2 people, with real-time sync and no accounts required.',
        modal:
          "Mobile app built with Expo and React Native so two people can jointly track spending on a shared credit card. No login required: a shared 16-character group code sent over WhatsApp links both devices, which sync in real time via Firebase Firestore. It includes a dashboard with balance and available spend per period, expense logging and editing, a monthly budget with cutoff date, and a dark, banking-style UI.",
      },
    ],
    experience: [
      {
        title: 'IT User Support Intern',
        role: 'AUMOVIO',
        date: 'Oct 2026 – Present',
        location: 'Querétaro — On-site',
        description:
          'Automated IT asset decommissioning during site closure by building a Python and Qt desktop tool that cross-checks and removes devices across Active Directory and BMC via Edge automation, capturing screenshot audit logs and cutting AD processing time from ~3 minutes to ~10 seconds per unit. Reduced DS Client Health compliance issues by ~74% (147 to ≤38 flagged devices) across CrowdStrike, BitLocker, and LAPS, and resolved widespread Windows 11 25H2 workstation lockouts through rapid on-site troubleshooting, OS recovery, and hardware inventory management alongside daily L1/L2 tickets.',
        tech: ['Python', 'Qt', 'Active Directory', 'BMC', 'CrowdStrike', 'BitLocker', 'LAPS', 'IT Support'],
      },
      {
        title: 'Tech Lead (Contract)',
        role: 'Latin Link',
        date: 'Sep 2026',
        location: 'Querétaro — Remote',
        description:
          'Delivered a production-ready blockchain payment feature on a tight 4-week deadline by leading a cross-functional team of two developers from architecture to deployment. Accelerated API and smart contract integration by translating complex third-party documentation into actionable sprint tasks, ensuring zero critical post-launch bugs through testing and release coordination.',
        tech: ['Technical Leadership', 'Blockchain', 'API Integration', 'Smart Contracts', 'Project Management'],
      },
      {
        title: 'Information Technology Trainee',
        role: 'Latin Link',
        date: 'Jul 2025 – Aug 2026',
        location: 'Querétaro — Remote',
        description:
          'Maintained ~99.9% service uptime across VPS and cPanel infrastructure by automating backups and configuring DNS, SSL/TLS, and email authentication protocols (SPF, DKIM, DMARC). Cut frontend deployment friction by managing GitHub workflows and automated CI/CD pipelines on Vercel. Optimized Web3 node stability on Songbird and Flare alongside APIs (OpenOcean, Reown, CoinMarketCap, Zerion, Upstash), and drove conversion insights with Google Analytics 4 (GA4) and PostHog while resolving critical production incidents in real time.',
        tech: ['VPS', 'cPanel', 'SPF/DKIM/DMARC', 'SSL/TLS', 'GitHub', 'CI/CD', 'Vercel', 'Web3', 'GA4', 'PostHog'],
      },
      {
        title: 'President — Software Engineering Student Society (IDS)',
        role: 'Universidad Tecmilenio',
        date: 'Aug 2025 – May 2026',
        location: 'Querétaro — On-site',
        description:
          'Directed student representation for the Software Development Engineering program, organizing technical workshops, industry talks, and career-readiness events for 30+ students. Boosted cross-cohort engagement by launching academic, athletic, and recreational initiatives focused on student well-being and retention.',
        tech: ['Leadership', 'Event Organization', 'Public Speaking', 'Community Building'],
      },
      {
        title: 'Engineering Team Lead — Hawk Racing (F1 in Schools / STEM Racing)',
        role: 'Universidad Tecmilenio',
        date: 'Aug 2021 – May 2025',
        location: 'Querétaro — On-site',
        description:
          'Led a multidisciplinary engineering team to 1st Place Nationally in Mexico, earning qualification to represent the country at the F1 in Schools World Finals. Won the Regional Best Engineering Development Award by spearheading aerodynamic optimization (CFD), precision CNC manufacturing, and CAD design under FIA/F1 in Schools regulations, and mentored successor cohorts (2024–2025) in CAD/CAM, project management, and sponsorship strategy.',
        tech: ['SOLIDWORKS', 'CAD/CAM', 'CFD', 'CNC Manufacturing', 'Project Management', 'Team Leadership'],
      },
      {
        title: 'Web & Technical Assistant',
        role: 'Miguel Diego, Organizador de Espacios',
        date: '2022 – 2024',
        location: 'Querétaro — On-site',
        description:
          "Built and launched the company's corporate website from scratch with technical and local SEO architecture to capture organic search traffic. Automated inbound lead qualification by connecting Facebook with an automated WhatsApp bot (cutting initial prospect response times from hours to seconds), streamlined custom melamine furniture production with automated BOM and cut-list workflows in PolyBoard, and produced 3D spatial renders for client presentations.",
        tech: ['Web Development', 'Technical SEO', 'WhatsApp Automation', 'PolyBoard', '3D Rendering', 'SOLIDWORKS'],
      },
    ],
    credlyProfile,
    credentials: buildCredentials('en'),
  },
};
