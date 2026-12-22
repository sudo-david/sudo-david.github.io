// ============================================================================
// 1. DICCIONARIO BILINGÜE (ESPAÑOL / INGLÉS) + DATOS DE PROYECTOS Y HABILIDADES
// ============================================================================
let currentLang = 'es'; // 'es' | 'en'

const UI_TEXT = {
  es: {
    bootSub: 'DESARROLLADOR DE SOFTWARE · HARDWARE · BACKEND · FRONTEND',
    bootBtn: 'ENTRAR AL PORTAFOLIO',
    bootHint: 'CONTROL: MOUSE O TECLADO (↑ ↓ ← → · ENTER = ✕ · ESC = ◯)',
    mainMenuTitle: 'Menú Principal',
    browserTitle: 'Proyectos y Habilidades',
    projectsExplorerTitle: 'Explorador de Proyectos',
    skillsExplorerTitle: 'Habilidades y Tecnologías',
    aboutTitle: 'Sobre Mí · Perfil Profesional',
    certsTitle: 'Certificaciones a futuro',
    contactTitle: 'Contacto y Enlaces Profesionales',
    configTitle: 'Ajustes Visuales',
    soundOn: 'SONIDO: SÍ',
    soundOff: 'SONIDO: NO',
    crtOn: 'RETRO: SÍ',
    crtOff: 'RETRO: NO',
    holoTag: 'PERFIL PROFESIONAL · @sudo-david',
    holoRole: 'Desarrollador de Software, Hardware, Backend y Frontend',
    holoBio:
      'Estudiante de Ingeniería y desarrollador integral en Software, Hardware, Backend (Python, Flask, Java, Spring Boot), Frontend moderno (Next.js, Tailwind CSS, JavaScript), bases de datos SQL y flujos con IA (Gemini, Claude, ChatGPT).',
    statLbl1: 'GITHUB',
    statLbl2: 'ESTADO',
    statVal2: 'ABIERTO A PROYECTOS',
    statLbl3: 'PERFIL',
    downloadCvBtn: 'Descargar CV',
    copyEmailBtn: 'Copiar Correo',
    emailCopied: 'Correo copiado: david11duquev@gmail.com',
    cvDownloading: 'Descargando Hoja de Vida (CV_David_Duque_Velez.pdf)...',
    menu0Title: 'Proyectos y Habilidades',
    menu0Sub: 'Explora mis aplicaciones desarrolladas, lenguajes, bases de datos y herramientas de IA',
    menuCertsTitle: 'Certificaciones a futuro',
    menuCertsSub: 'Hoja de ruta en Ciencia de Datos, IA, Ciberseguridad, Diseño UX y Python',
    menu1Title: 'Sobre Mí y Hoja de Vida (CV)',
    menu1Sub: 'Educación (Politécnico JIC), perfil profesional y descarga directa de mi CV en PDF',
    menu2Title: 'Contacto y Enlaces',
    menu2Sub: 'LinkedIn, correo personal directo, perfil de GitHub y canales para conversar',
    menu3Title: 'Ajustes Visuales',
    menu3Sub: 'Personaliza el idioma (ES/EN), el tema de color, la animación y el sonido',
    browserHeading: 'Selecciona una Sección para Explorar',
    slotDescProjects: 'Portafolio de Proyectos — NEXUS Social y Portafolio Interactivo 3D',
    slotDescSkills: 'Habilidades y Tecnologías — Lenguajes, bases de datos y flujo potenciado con IA',
    slotDescDisc: 'Próximamente — Nuevos proyectos de software, hardware y web en desarrollo',
    comingSoonToast: 'Próximamente: Nuevo proyecto en fase de desarrollo',
    slot1Badge: 'PROYECTOS',
    slot1Title: 'Portafolio de Proyectos',
    slot1Desc: 'Aplicaciones web, arquitectura de bases de datos y sistemas',
    slot1Foot: '2 Proyectos Documentados · Ver Código',
    slot2Badge: 'SW · HW · IA',
    slot2Title: 'Habilidades y Tecnologías',
    slot2Desc: 'Tarjetas por área: Backend, Frontend, BD, Hardware, IA y Git',
    slot2Foot: '12 Competencias · Python, Spring Boot, Next.js, Tailwind...',
    slot3Title: 'Próximamente · Nuevo Proyecto',
    slot3Desc: 'En desarrollo activo · Software, Hardware & Web',
    slot3Foot: 'Próximamente · En Construcción',
    sec1Badge: 'SECCIÓN 01 · PROYECTOS REALIZADOS',
    sec1Title: 'Proyectos y Aplicaciones Desarrolladas',
    sec2Badge: 'SECCIÓN 02 · SOFTWARE, HARDWARE, BD E IA',
    sec2Title: 'Habilidades por Área (Backend, Frontend, BD, Hardware, IA y Git)',
    fltAll: 'Todas (12)',
    fltBackend: 'Backend',
    fltFrontend: 'Frontend',
    fltDb: 'Bases de Datos',
    fltHw: 'Hardware',
    fltAi: 'IA & Herramientas',
    projectsCountSuffix: 'Proyectos Disponibles',
    skillsCountSuffix: 'Tecnologías Mostradas',
    levelLabel: 'NIVEL / ENFOQUE',
    cfgTitle: 'Ajustes Visuales, Idioma y Sonido',
    cfgSub: 'Personaliza la apariencia y el idioma de este portafolio interactivo',
    cfgLblLang: 'Idioma del Portafolio / Language',
    cfgValLang: 'Español (ES)',
    cfgLblCrt: 'Efecto de Pantalla Retro (Scanlines)',
    cfgValOn: 'Activado',
    cfgValOff: 'Desactivado',
    cfgLblTheme: 'Tema de Color del Cristal',
    cfgLblSpeed: 'Velocidad de Animación 3D',
    cfgLblAspect: 'Formato de Pantalla',
    cfgValAspect169: '16:9 Pantalla Completa',
    cfgValAspect43: '4:3 Compacto',
    cfgLblAudio: 'Efectos de Sonido Interactivos',
    cfgValAudioOn: 'Activados',
    cfgValAudioOff: 'Silenciados',
    footEnter: 'Abrir / Seleccionar',
    footBack: 'Volver Atrás',
    footCfg: 'Ajustes Visuales',
    footHome: 'Ir al Inicio',
    certsBadge: 'HOJA DE RUTA · COURSERA',
    certsHeading: 'Certificaciones a futuro',
    certsSub: 'Certificados Profesionales en Coursera que planeo cursar.',
    certsCountSuffix: 'Certificaciones Planificadas',
    certViewBtn: '✕ Ver info del curso en Coursera ↗',
  },
  en: {
    bootSub: 'SOFTWARE · HARDWARE · BACKEND · FRONTEND DEVELOPER',
    bootBtn: 'ENTER PORTFOLIO',
    bootHint: 'CONTROL: MOUSE OR KEYBOARD (↑ ↓ ← → · ENTER = ✕ · ESC = ◯)',
    mainMenuTitle: 'Main Menu',
    browserTitle: 'Projects & Skills',
    projectsExplorerTitle: 'Project Explorer',
    skillsExplorerTitle: 'Skills & Technologies',
    aboutTitle: 'About Me · Developer Profile',
    certsTitle: 'Future Certifications',
    contactTitle: 'Contact & Professional Links',
    configTitle: 'Visual Settings',
    soundOn: 'AUDIO: ON',
    soundOff: 'AUDIO: OFF',
    crtOn: 'RETRO: ON',
    crtOff: 'RETRO: OFF',
    holoTag: 'DEVELOPER PROFILE · @sudo-david',
    holoRole: 'Software, Hardware, Backend & Frontend Developer',
    holoBio:
      'Engineering student and versatile developer across Software, Hardware, Backend (Python, Flask, Java, Spring Boot), modern Frontend (Next.js, Tailwind CSS, JavaScript), SQL databases, and AI workflows (Gemini, Claude, ChatGPT).',
    statLbl1: 'GITHUB',
    statLbl2: 'STATUS',
    statVal2: 'OPEN TO PROJECTS',
    statLbl3: 'PROFILE',
    downloadCvBtn: 'Download CV',
    copyEmailBtn: 'Copy Email',
    emailCopied: 'Email copied: david11duquev@gmail.com',
    cvDownloading: 'Downloading Resume (CV_David_Duque_Velez.pdf)...',
    menu0Title: 'Projects & Skills',
    menu0Sub: 'Explore my full-stack applications, programming languages, databases, and AI tools',
    menuCertsTitle: 'Future Certifications',
    menuCertsSub: 'Roadmap across Data Science, AI, Cybersecurity, UX Design, and Python',
    menu1Title: 'About Me & Resume (CV)',
    menu1Sub: 'Education (Politécnico JIC), professional profile, and direct PDF Resume download',
    menu2Title: 'Contact & Links',
    menu2Sub: 'LinkedIn, direct email, GitHub profile, and channels to get in touch',
    menu3Title: 'Visual Settings',
    menu3Sub: 'Customize language (ES/EN), crystal color theme, 3D speed, and sound',
    browserHeading: 'Select a Section to Explore',
    slotDescProjects: 'Project Portfolio — NEXUS Social & 3D Interactive Portfolio',
    slotDescSkills: 'Skills & Technologies — Languages, frameworks, SQL, and AI-powered workflow',
    slotDescDisc: 'Coming Soon — New software, hardware, and web projects in active development',
    comingSoonToast: 'Coming Soon: New project currently in development',
    slot1Badge: 'PROJECTS',
    slot1Title: 'Project Portfolio',
    slot1Desc: 'Full-stack web apps, database architecture, and systems',
    slot1Foot: '2 Documented Projects · View Source',
    slot2Badge: 'SW · HW · AI',
    slot2Title: 'Skills & Technologies',
    slot2Desc: 'Individual cards by area: Backend, Frontend, DB, Hardware, AI, and Git',
    slot2Foot: '12 Competencies · Python, Spring Boot, Next.js, Tailwind...',
    slot3Title: 'Coming Soon · New Project',
    slot3Desc: 'In active development · Software, Hardware & Web',
    slot3Foot: 'Coming Soon · Work in Progress',
    sec1Badge: 'SECTION 01 · COMPLETED PROJECTS',
    sec1Title: 'Developed Projects & Applications',
    sec2Badge: 'SECTION 02 · SOFTWARE, HARDWARE, DB & AI',
    sec2Title: 'Skills by Area (Backend, Frontend, DB, Hardware, AI & Git)',
    fltAll: 'All (12)',
    fltBackend: 'Backend',
    fltFrontend: 'Frontend',
    fltDb: 'Databases',
    fltHw: 'Hardware',
    fltAi: 'AI & Tools',
    projectsCountSuffix: 'Projects Available',
    skillsCountSuffix: 'Technologies Shown',
    levelLabel: 'PROFICIENCY / FOCUS',
    cfgTitle: 'Visual, Language & Audio Settings',
    cfgSub: 'Customize the look, feel, and language of this interactive portfolio',
    cfgLblLang: 'Portfolio Language / Idioma',
    cfgValLang: 'English (EN)',
    cfgLblCrt: 'Retro CRT Scanlines Effect',
    cfgValOn: 'Enabled',
    cfgValOff: 'Disabled',
    cfgLblTheme: 'Crystal Orb Color Theme',
    cfgLblSpeed: '3D Animation Speed',
    cfgLblAspect: 'Screen Aspect Ratio',
    cfgValAspect169: '16:9 Widescreen',
    cfgValAspect43: '4:3 Compact',
    cfgLblAudio: 'Interactive Sound Effects',
    cfgValAudioOn: 'Enabled',
    cfgValAudioOff: 'Muted',
    footEnter: 'Open / Select',
    footBack: 'Go Back',
    footCfg: 'Visual Settings',
    footHome: 'Main Menu',
    certsBadge: 'ROADMAP · COURSERA',
    certsHeading: 'Future Certifications',
    certsSub: 'Coursera Professional Certificates I plan to take.',
    certsCountSuffix: 'Planned Certifications',
    certViewBtn: '✕ View course info on Coursera ↗',
  },
};

const PORTFOLIO_DATA = {
  projects: [
    {
      id: 'nexus-social',
      code: 'NX',
      color: 'linear-gradient(135deg, #00e5ff, #2563eb)',
      level: 5,
      es: {
        title: 'NEXUS Social',
        subtitle: 'Aplicación Web Full-Stack · Red Social',
        category: 'Proyecto Principal · Python & MySQL',
        areaLabel: 'Full-Stack',
        levelText: 'Proyecto Completo',
        desc: 'Red social completa desarrollada desde cero con Python (Flask) y base de datos MySQL. Permite registro e inicio de sesión seguro con contraseñas encriptadas (Bcrypt), publicación de contenido con imágenes, sistema de "Me gusta", comentarios, buscador de personas, solicitudes de amistad y chat directo en tiempo real.',
        tags: ['Python', 'Flask 3.0', 'MySQL', 'Bcrypt', 'Tailwind CSS', 'JavaScript'],
        links: [
          { label: '✕ Ver Código en GitHub', url: 'https://github.com/sudo-david/nexus-social' },
          { label: '◈ Ver Diagrama ER (Base de Datos)', action: 'open-er' },
        ],
      },
      en: {
        title: 'NEXUS Social',
        subtitle: 'Full-Stack Web Application · Social Network',
        category: 'Flagship Project · Python & MySQL',
        areaLabel: 'Full-Stack',
        levelText: 'Full Production App',
        desc: 'Complete social network built from scratch with Python (Flask) and MySQL. Features secure user authentication with Bcrypt password hashing, image posts, likes, comments, live user search, friend requests, and real-time direct messaging.',
        tags: ['Python', 'Flask 3.0', 'MySQL', 'Bcrypt', 'Tailwind CSS', 'JavaScript'],
        links: [
          { label: '✕ View Source on GitHub', url: 'https://github.com/sudo-david/nexus-social' },
          { label: '◈ View Database ER Diagram', action: 'open-er' },
        ],
      },
    },
    {
      id: 'interactive-portfolio',
      code: '3D',
      color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      level: 5,
      es: {
        title: 'Portafolio Interactivo 3D (DAVID - OS)',
        subtitle: 'Experiencia Web Bilingüe con Motor Canvas 3D',
        category: 'Desarrollo Frontend · Canvas 3D & Web Audio',
        areaLabel: 'Frontend',
        levelText: 'UI Creativa 3D',
        desc: 'Este mismo portafolio web: combina navegación intuitiva en español e inglés con un motor 3D propio en HTML5 Canvas (torres volumétricas con iluminación por caras y cámara en perspectiva) y audio sintetizado en tiempo real.',
        tags: ['HTML5 Canvas 3D', 'JavaScript ES6+', 'Web Audio API', 'Bilingüe ES/EN'],
        links: [{ label: '✕ Ver Perfil de GitHub', url: 'https://github.com/sudo-david' }],
      },
      en: {
        title: '3D Interactive Portfolio (DAVID - OS)',
        subtitle: 'Bilingual Web Experience with Custom Canvas 3D Engine',
        category: 'Frontend Development · Canvas 3D & Web Audio',
        areaLabel: 'Frontend',
        levelText: 'Creative 3D UI',
        desc: 'This interactive portfolio itself: combines recruiter-friendly bilingual navigation (ES/EN) with a custom 3D projection engine on HTML5 Canvas (volumetric prism towers with face shading and perspective camera) and real-time Web Audio synthesis.',
        tags: ['HTML5 Canvas 3D', 'JavaScript ES6+', 'Web Audio API', 'Bilingual ES/EN'],
        links: [{ label: '✕ View GitHub Profile', url: 'https://github.com/sudo-david' }],
      },
    },
  ],

  skills: [
    // ── BACKEND ──
    {
      id: 'lang-python',
      code: 'PY',
      color: 'linear-gradient(135deg, #2563eb, #eab308)',
      area: 'Backend',
      level: 5,
      es: {
        title: 'Python',
        subtitle: 'Lenguaje Principal de Backend & Scripting',
        category: 'Backend · Lenguaje Principal',
        areaLabel: 'Backend',
        levelText: 'Fuerte / Principal',
        desc: 'Mi lenguaje principal para el desarrollo de lógica de negocio en el servidor, estructuras de datos, programación modular, conexión con bases de datos relacionales, manejo de sesiones y automatización.',
        tags: ['Python 3', 'Backend', 'Estructuras de Datos', 'APIs', 'Scripting'],
        links: [{ label: '✕ Ver Proyecto en Python (NEXUS)', url: 'https://github.com/sudo-david/nexus-social' }],
      },
      en: {
        title: 'Python',
        subtitle: 'Primary Backend & Scripting Language',
        category: 'Backend · Primary Language',
        areaLabel: 'Backend',
        levelText: 'Strong / Primary',
        desc: 'My core language for server-side business logic, data structures, modular programming, relational database integration, session management, and automation scripts.',
        tags: ['Python 3', 'Backend', 'Data Structures', 'APIs', 'Scripting'],
        links: [{ label: '✕ View Python Project (NEXUS)', url: 'https://github.com/sudo-david/nexus-social' }],
      },
    },
    {
      id: 'fw-flask',
      code: 'FL',
      color: 'linear-gradient(135deg, #0ea5e9, #1e40af)',
      area: 'Backend',
      level: 4,
      es: {
        title: 'Flask & APIs REST',
        subtitle: 'Arquitectura Modular con Blueprints',
        category: 'Backend · Framework Web',
        areaLabel: 'Backend',
        levelText: 'Intermedio - Alto',
        desc: 'Construcción de servidores web y APIs RESTful en Python usando el patrón Application Factory, división limpia por Blueprints, autenticación con Bcrypt y sesiones del lado del servidor.',
        tags: ['Flask 3.0', 'REST APIs', 'Blueprints', 'Bcrypt', 'Flask-Session'],
        links: [{ label: '✕ Ver Rutas Flask en NEXUS', url: 'https://github.com/sudo-david/nexus-social/tree/main/routes' }],
      },
      en: {
        title: 'Flask & REST APIs',
        subtitle: 'Modular Architecture with Blueprints',
        category: 'Backend · Web Framework',
        areaLabel: 'Backend',
        levelText: 'Upper-Intermediate',
        desc: 'Building Python web servers and RESTful APIs using the Application Factory pattern, modular Blueprints, Bcrypt password authentication, and server-side sessions.',
        tags: ['Flask 3.0', 'REST APIs', 'Blueprints', 'Bcrypt', 'Flask-Session'],
        links: [{ label: '✕ View Flask Routes in NEXUS', url: 'https://github.com/sudo-david/nexus-social/tree/main/routes' }],
      },
    },
    {
      id: 'lang-java',
      code: 'JV',
      color: 'linear-gradient(135deg, #ea580c, #dc2626)',
      area: 'Backend',
      level: 2,
      es: {
        title: 'Java (Nivel Básico)',
        subtitle: 'Fundamentos de Programación Orientada a Objetos',
        category: 'Backend · Conocimientos Fundamentales',
        areaLabel: 'Backend',
        levelText: 'Básico / Académico',
        desc: 'Experiencia formativa y académica trabajando con los fundamentos de Programación Orientada a Objetos (clases, objetos, herencia y lógica estructurada) en proyectos universitarios.',
        tags: ['Java (Básico)', 'Fundamentos POO', 'Lógica de Programación', 'Proyectos Académicos'],
        links: [{ label: '✕ Ver Perfil de GitHub (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
      en: {
        title: 'Java (Basic Level)',
        subtitle: 'Object-Oriented Programming Fundamentals',
        category: 'Backend · Foundational Knowledge',
        areaLabel: 'Backend',
        levelText: 'Basic / Academic',
        desc: 'Academic and foundational experience working with Object-Oriented Programming concepts (classes, objects, inheritance, and structured logic) in university coursework.',
        tags: ['Java (Basic)', 'OOP Fundamentals', 'Programming Logic', 'Academic Projects'],
        links: [{ label: '✕ View GitHub Profile (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
    },
    {
      id: 'fw-springboot',
      code: 'SB',
      color: 'linear-gradient(135deg, #16a34a, #15803d)',
      area: 'Backend',
      level: 3,
      es: {
        title: 'Spring Boot',
        subtitle: 'Servicios Backend y APIs REST en el Ecosistema Java',
        category: 'Backend · Framework Java',
        areaLabel: 'Backend',
        levelText: 'Práctico / Académico',
        desc: 'Desarrollo de aplicaciones y servicios web en el ecosistema Java utilizando Spring Boot, creación de controladores REST, inyección de dependencias y estructuración por capas.',
        tags: ['Spring Boot', 'Java Backend', 'REST Controllers', 'Arquitectura por Capas'],
        links: [{ label: '✕ Ver Perfil de GitHub (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
      en: {
        title: 'Spring Boot',
        subtitle: 'Backend Services & REST APIs in the Java Ecosystem',
        category: 'Backend · Java Framework',
        areaLabel: 'Backend',
        levelText: 'Practical / Academic',
        desc: 'Building web services and backend applications in the Java ecosystem using Spring Boot, REST controllers, dependency injection, and layered architecture.',
        tags: ['Spring Boot', 'Java Backend', 'REST Controllers', 'Layered Architecture'],
        links: [{ label: '✕ View GitHub Profile (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
    },

    // ── FRONTEND ──
    {
      id: 'fw-nextjs',
      code: 'NX',
      color: 'linear-gradient(135deg, #1e293b, #38bdf8)',
      area: 'Frontend',
      level: 4,
      es: {
        title: 'Next.js & React',
        subtitle: 'Aplicaciones Web Modernas Basadas en Componentes',
        category: 'Frontend · Framework Full-Stack / UI',
        areaLabel: 'Frontend',
        levelText: 'Práctico / Moderno',
        desc: 'Desarrollo de interfaces modernas basadas en componentes reutilizables, enrutamiento estructurado, renderizado optimizado y consumo eficiente de APIs.',
        tags: ['Next.js', 'React', 'Componentes', 'SSR / CSR', 'Frontend Moderno'],
        links: [{ label: '✕ Ver Perfil de GitHub (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
      en: {
        title: 'Next.js & React',
        subtitle: 'Modern Component-Based Web Applications',
        category: 'Frontend · Full-Stack / UI Framework',
        areaLabel: 'Frontend',
        levelText: 'Practical / Modern',
        desc: 'Building modern user interfaces with reusable components, structured routing, optimized rendering, and seamless API integration.',
        tags: ['Next.js', 'React', 'Components', 'SSR / CSR', 'Modern Frontend'],
        links: [{ label: '✕ View GitHub Profile (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
    },
    {
      id: 'fw-tailwind',
      code: 'TW',
      color: 'linear-gradient(135deg, #06b6d4, #0284c7)',
      area: 'Frontend',
      level: 5,
      es: {
        title: 'Tailwind CSS',
        subtitle: 'Estilizado Moderno Utility-First y Diseño Responsivo',
        category: 'Frontend · Framework CSS',
        areaLabel: 'Frontend',
        levelText: 'Fuerte / Uso Diario',
        desc: 'Construcción rápida de interfaces modernas, limpias y totalmente responsivas mediante clases utilitarias con Tailwind CSS, sistemas de diseño consistentes, modo oscuro y animaciones.',
        tags: ['Tailwind CSS', 'Utility-First CSS', 'Diseño Responsivo', 'UI / UX Moderno'],
        links: [{ label: '✕ Ver UI con Tailwind en NEXUS', url: 'https://github.com/sudo-david/nexus-social/tree/main/templates' }],
      },
      en: {
        title: 'Tailwind CSS',
        subtitle: 'Utility-First Modern Styling & Responsive Design',
        category: 'Frontend · CSS Framework',
        areaLabel: 'Frontend',
        levelText: 'Strong / Daily Use',
        desc: 'Rapidly building clean, modern, and fully responsive user interfaces using Tailwind CSS utility classes, consistent design systems, dark themes, and custom animations.',
        tags: ['Tailwind CSS', 'Utility-First CSS', 'Responsive Design', 'Modern UI / UX'],
        links: [{ label: '✕ View Tailwind UI in NEXUS', url: 'https://github.com/sudo-david/nexus-social/tree/main/templates' }],
      },
    },
    {
      id: 'lang-js',
      code: 'JS',
      color: 'linear-gradient(135deg, #f59e0b, #ca8a04)',
      area: 'Frontend',
      level: 4,
      es: {
        title: 'JavaScript (ES6+)',
        subtitle: 'Interactividad Dinámica, Fetch API & Canvas',
        category: 'Frontend · Lenguaje de Programación',
        areaLabel: 'Frontend',
        levelText: 'Intermedio - Alto',
        desc: 'Programación asíncrona en el navegador (Async/Await, Fetch API) para comunicar el frontend con el backend en tiempo real, manipulación dinámica del DOM y gráficos interactivos en HTML5 Canvas.',
        tags: ['JavaScript ES6+', 'Async / Await', 'Fetch API', 'DOM', 'HTML5 Canvas'],
        links: [{ label: '✕ Ver Perfil de GitHub (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
      en: {
        title: 'JavaScript (ES6+)',
        subtitle: 'Dynamic Interactivity, Fetch API & Canvas',
        category: 'Frontend · Programming Language',
        areaLabel: 'Frontend',
        levelText: 'Upper-Intermediate',
        desc: 'Asynchronous browser programming (Async/Await, Fetch API) for real-time backend communication, dynamic DOM manipulation, and interactive 2D/3D graphics on HTML5 Canvas.',
        tags: ['JavaScript ES6+', 'Async / Await', 'Fetch API', 'DOM', 'HTML5 Canvas'],
        links: [{ label: '✕ View GitHub Profile (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
    },
    {
      id: 'ui-html-css-tailwind',
      code: 'WEB',
      color: 'linear-gradient(135deg, #ec4899, #6366f1)',
      area: 'Frontend',
      level: 5,
      es: {
        title: 'HTML5, CSS3 & Jinja2',
        subtitle: 'Maquetación Semántica, Variables CSS y Plantillas',
        category: 'Frontend · Estándares Web',
        areaLabel: 'Frontend',
        levelText: 'Fuerte / Dominio',
        desc: 'Estructura semántica en HTML5, hojas de estilo en CSS3 con Flexbox, CSS Grid, variables personalizadas, animaciones fluidas y renderizado de plantillas dinámicas con Jinja2.',
        tags: ['HTML5', 'CSS3', 'Flexbox & Grid', 'Animaciones CSS', 'Jinja2'],
        links: [{ label: '✕ Ver Plantillas UI en NEXUS', url: 'https://github.com/sudo-david/nexus-social/tree/main/templates' }],
      },
      en: {
        title: 'HTML5, CSS3 & Jinja2',
        subtitle: 'Semantic Markup, CSS Variables & Dynamic Templates',
        category: 'Frontend · Web Standards',
        areaLabel: 'Frontend',
        levelText: 'Strong Proficiency',
        desc: 'Semantic HTML5 structure, modern CSS3 layouts with Flexbox and Grid, custom properties, keyframe animations, and dynamic server-rendered templates with Jinja2.',
        tags: ['HTML5', 'CSS3', 'Flexbox & Grid', 'CSS Animations', 'Jinja2'],
        links: [{ label: '✕ View UI Templates in NEXUS', url: 'https://github.com/sudo-david/nexus-social/tree/main/templates' }],
      },
    },

    // ── BASES DE DATOS ──
    {
      id: 'db-mysql',
      code: 'SQL',
      color: 'linear-gradient(135deg, #059669, #10b981)',
      area: 'Bases de Datos',
      level: 4,
      es: {
        title: 'MySQL & Bases de Datos SQL',
        subtitle: 'Consultas Relacionales y Gestión de Datos',
        category: 'Bases de Datos · Motor Relacional',
        areaLabel: 'Bases de Datos',
        levelText: 'Intermedio - Alto',
        desc: 'Escritura de consultas SQL (JOINs, subconsultas, agregaciones GROUP BY), diseño de tablas con llaves primarias y foráneas en cascada, y consultas parametrizadas para prevenir SQL Injection.',
        tags: ['MySQL 8', 'Consultas SQL', 'JOINs & Subqueries', 'Seguridad SQL'],
        links: [{ label: '✕ Ver Script SQL en NEXUS', url: 'https://github.com/sudo-david/nexus-social/blob/main/db_scripts.txt' }],
      },
      en: {
        title: 'MySQL & Relational SQL',
        subtitle: 'Relational Queries & Data Management',
        category: 'Databases · Relational Engine',
        areaLabel: 'Databases',
        levelText: 'Upper-Intermediate',
        desc: 'Writing relational SQL queries (JOINs, subqueries, GROUP BY aggregations), designing tables with cascading primary/foreign keys, and using parameterized queries to prevent SQL Injection.',
        tags: ['MySQL 8', 'SQL Queries', 'JOINs & Subqueries', 'SQL Security'],
        links: [{ label: '✕ View SQL Script in NEXUS', url: 'https://github.com/sudo-david/nexus-social/blob/main/db_scripts.txt' }],
      },
    },

    // ── HARDWARE & SOPORTE TÉCNICO ──
    {
      id: 'hw-maintenance',
      code: 'HW',
      color: 'linear-gradient(135deg, #0284c7, #334155)',
      area: 'Hardware',
      level: 5,
      es: {
        title: 'Hardware: CPUs, Portátiles & Equipos Mini',
        subtitle: 'Mantenimiento Preventivo/Correctivo · HP, Lenovo y Dell',
        category: 'Hardware · Soporte Técnico e Infraestructura',
        areaLabel: 'Hardware',
        levelText: 'Experiencia Práctica',
        desc: 'Diagnóstico, ensamble, actualización de componentes (RAM, unidades SSD/NVMe, pasta térmica) y mantenimiento preventivo y correctivo de CPUs de escritorio, portátiles y equipos corporativos Mini PC (principalmente de las líneas HP, Lenovo y Dell).',
        tags: ['CPUs de Escritorio', 'Portátiles / Laptops', 'Equipos Mini PC', 'HP · Lenovo · Dell', 'Diagnóstico y Mejora'],
        links: [{ label: '✕ Ver Perfil de GitHub (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
      en: {
        title: 'Hardware: Desktops, Laptops & Mini PCs',
        subtitle: 'Preventive/Corrective Maintenance · HP, Lenovo & Dell',
        category: 'Hardware · Technical Support & Infrastructure',
        areaLabel: 'Hardware',
        levelText: 'Hands-On Experience',
        desc: 'Hardware diagnostics, component upgrades (RAM, SSD/NVMe drives, thermal paste), assembly, and preventive/corrective maintenance for desktop CPUs, laptops, and enterprise Mini PCs (specializing in HP, Lenovo, and Dell lines).',
        tags: ['Desktop CPUs', 'Laptops', 'Mini PCs', 'HP · Lenovo · Dell', 'Diagnostics & Upgrades'],
        links: [{ label: '✕ View GitHub Profile (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
    },

    // ── IA & HERRAMIENTAS ──
    {
      id: 'ai-workflows',
      code: 'AI',
      color: 'linear-gradient(135deg, #a855f7, #00e5ff)',
      area: 'IA & Herramientas',
      level: 5,
      es: {
        title: 'IA Aplicada: Gemini, Claude, ChatGPT & Grok',
        subtitle: 'Desarrollo Asistido por IA & Prompt Engineering',
        category: 'IA & Productividad · Flujo Moderno',
        areaLabel: 'IA & Productividad',
        levelText: 'Uso Diario Avanzado',
        desc: 'Integración estratégica de modelos de IA (Google Gemini, Anthropic Claude, OpenAI ChatGPT y Grok) en el ciclo de desarrollo de software: aceleración de prototipado, depuración de errores complejos, análisis de arquitectura, refactorización limpia y documentación técnica.',
        tags: ['Google Gemini', 'Claude AI', 'ChatGPT', 'Grok', 'Prompt Engineering'],
        links: [{ label: '✕ Ver Proyectos en GitHub (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
      en: {
        title: 'Applied AI: Gemini, Claude, ChatGPT & Grok',
        subtitle: 'AI-Assisted Development & Prompt Engineering',
        category: 'AI & Productivity · Modern Workflow',
        areaLabel: 'AI & Productivity',
        levelText: 'Advanced Daily Use',
        desc: 'Strategic integration of leading AI models (Google Gemini, Anthropic Claude, OpenAI ChatGPT, and Grok) across the software lifecycle: rapid prototyping, complex bug diagnosis, architecture review, clean code refactoring, and technical documentation.',
        tags: ['Google Gemini', 'Claude AI', 'ChatGPT', 'Grok', 'Prompt Engineering'],
        links: [{ label: '✕ View GitHub Projects (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
    },
    {
      id: 'tools-git',
      code: 'GIT',
      color: 'linear-gradient(135deg, #f97316, #be123c)',
      area: 'IA & Herramientas',
      level: 4,
      es: {
        title: 'Git, GitHub & Entornos Dev',
        subtitle: 'Control de Versiones y Flujo de Ingeniería',
        category: 'Herramientas · Flujo de Trabajo',
        areaLabel: 'Herramientas',
        levelText: 'Intermedio - Alto',
        desc: 'Gestión de código fuente con Git y GitHub, manejo seguro de configuración mediante variables de entorno (.env), entornos virtuales de Python y uso de consola en Linux y Windows.',
        tags: ['Git', 'GitHub', 'Variables .env', 'Terminal / CLI', 'VS Code'],
        links: [{ label: '✕ Ver Perfil de GitHub (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
      en: {
        title: 'Git, GitHub & Dev Environments',
        subtitle: 'Version Control & Engineering Workflow',
        category: 'Tools · Engineering Workflow',
        areaLabel: 'Tools',
        levelText: 'Upper-Intermediate',
        desc: 'Source code management with Git and GitHub, secure configuration handling via environment variables (.env), Python virtual environments, and CLI workflows on Linux and Windows.',
        tags: ['Git', 'GitHub', '.env Variables', 'Terminal / CLI', 'VS Code'],
        links: [{ label: '✕ View GitHub Profile (@sudo-david)', url: 'https://github.com/sudo-david' }],
      },
    },
  ],

  certifications: [
    {
      id: 'cert-ibm-ds',
      url: 'https://www.coursera.org/professional-certificates/ibm-data-science',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
      color: 'linear-gradient(135deg, #1d4ed8, #0f172a)',
      priority: true,
      es: {
        issuer: 'IBM · Coursera',
        title: 'Certificado Profesional de Ciencia de datos de IBM',
        status: 'A futuro',
      },
      en: {
        issuer: 'IBM · Coursera',
        title: 'IBM Data Science Professional Certificate',
        status: 'Planned',
      },
    },
    {
      id: 'cert-google-ai',
      url: 'https://www.coursera.org/professional-certificates/google-ai',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/><circle cx="19" cy="5" r="1.2" fill="currentColor"/></svg>`,
      color: 'linear-gradient(135deg, #9333ea, #2563eb)',
      priority: true,
      es: {
        issuer: 'Google · Coursera',
        title: 'Certificado Profesional de IA de Google',
        status: 'A futuro',
      },
      en: {
        issuer: 'Google · Coursera',
        title: 'Google AI Professional Certificate',
        status: 'Planned',
      },
    },
    {
      id: 'cert-google-cyber',
      url: 'https://www.coursera.org/professional-certificates/google-cybersecurity',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
      color: 'linear-gradient(135deg, #059669, #064e3b)',
      priority: false,
      es: {
        issuer: 'Google · Coursera',
        title: 'Certificado Profesional de Ciberseguridad de Google',
        status: 'A futuro',
      },
      en: {
        issuer: 'Google · Coursera',
        title: 'Google Cybersecurity Professional Certificate',
        status: 'Planned',
      },
    },
    {
      id: 'cert-google-ux',
      url: 'https://www.coursera.org/professional-certificates/google-ux-design',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
      color: 'linear-gradient(135deg, #0284c7, #6366f1)',
      priority: false,
      es: {
        issuer: 'Google · Coursera',
        title: 'Certificado Profesional de Diseño UX de Google',
        status: 'A futuro',
      },
      en: {
        issuer: 'Google · Coursera',
        title: 'Google UX Design Professional Certificate',
        status: 'Planned',
      },
    },
    {
      id: 'cert-ms-python',
      url: 'https://www.coursera.org/professional-certificates/microsoft-python-developer',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c-4 0-4 2-4 4v2h5v1H6.5C4 9 3 10.5 3 13.5S4 18 6.5 18H8v-2.5c0-2 1.5-3.5 3.5-3.5h4c1.4 0 2.5-1.1 2.5-2.5V6c0-2-1-4-6-4z"/><path d="M12 22c4 0 4-2 4-4v-2h-5v-1h6.5c2.5 0 3.5-1.5 3.5-4.5S20 6 17.5 6H16v2.5c0 2-1.5 3.5-3.5 3.5h-4C7.1 12 6 13.1 6 14.5V18c0 2 1 4 6 4z"/><circle cx="10" cy="5.5" r="0.9" fill="currentColor"/><circle cx="14" cy="18.5" r="0.9" fill="currentColor"/></svg>`,
      color: 'linear-gradient(135deg, #2563eb, #eab308)',
      priority: true,
      es: {
        issuer: 'Microsoft · Coursera',
        title: 'Certificado Profesional de Microsoft Python Development',
        status: 'A futuro',
      },
      en: {
        issuer: 'Microsoft · Coursera',
        title: 'Microsoft Python Development Professional Certificate',
        status: 'Planned',
      },
    },
  ],
};

// ============================================================================
// 2. SINTETIZADOR DE SONIDO RETRO-FUTURISTA (Web Audio API)
// ============================================================================
class RetroAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playBootChord() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const freqs = [146.83, 220.0, 293.66, 369.99, 440.0, 587.33, 659.25];
    freqs.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.4 + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 3.3);
    });
  }

  playMove() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1318.5, now);
    osc.frequency.exponentialRampToValueAtTime(1975.5, now + 0.065);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playSelect() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    [880, 1318.5, 1760].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.045);

      gain.gain.setValueAtTime(0.055, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + 0.46);
    });
  }

  playBack() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.16);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.23);
  }
}

const sfx = new RetroAudioEngine();

// ============================================================================
// 3. MOTOR 3D EN CANVAS: VISTA CENITAL DE MONOLITOS PS2 + ORBES CON ESTELA
// ============================================================================
const canvas = document.getElementById('ps2-canvas');
const ctx = canvas.getContext('2d');

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

let orbSpeedMultiplier = 1;
let transitionImpulse = 0; // Impulso momentáneo de los orbes y ondas al cambiar de pantalla
let themeHue = 212;
const mouse = { x: width / 2, y: height / 2, smoothX: 0, smoothY: 0 };
const crystalRipples = [];

function spawnCrystalRipple(x = width * 0.5, y = height * 0.5) {
  crystalRipples.push({ x, y, r: 12, maxR: Math.max(width, height) * 0.55, alpha: 0.55 });
  transitionImpulse = 1.6;
}

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

let cameraDiveProgress = 0;
let isEntered = false;

// Posiciones de Cámara 3D Dinámica según la pantalla activa
const CAMERA_PRESETS = {
  boot:             { fov: 485, panX: 0,    panY: 0,    roll: -0.08, vpShiftX: 0,   vpShiftY: 0,   orbSpread: 1.05 },
  main:             { fov: 565, panX: 0,    panY: 0,    roll: 0.0,   vpShiftX: 0,   vpShiftY: 0,   orbSpread: 1.0  },
  browser:          { fov: 520, panX: -55,  panY: -35,  roll: 0.22,  vpShiftX: -35, vpShiftY: 20,  orbSpread: 1.15 },
  'memcard-projects': { fov: 635, panX: -125, panY: -60,  roll: -0.32, vpShiftX: 55,  vpShiftY: -25, orbSpread: 0.88 },
  'memcard-skills':   { fov: 620, panX: 115,  panY: 55,   roll: 0.36,  vpShiftX: -50, vpShiftY: 30,  orbSpread: 0.92 },
  certs:            { fov: 550, panX: 70,   panY: 80,   roll: -0.44, vpShiftX: -30, vpShiftY: -20, orbSpread: 1.08 },
  config:           { fov: 495, panX: 25,   panY: -85,  roll: 0.58,  vpShiftX: 0,   vpShiftY: -35, orbSpread: 0.78 },
  'modal-profile':  { fov: 595, panX: -85,  panY: 70,   roll: -0.24, vpShiftX: 40,  vpShiftY: 25,  orbSpread: 0.95 },
  'modal-network':  { fov: 585, panX: 95,   panY: -65,  roll: 0.28,  vpShiftX: -40, vpShiftY: -25, orbSpread: 0.95 },
};

const camState = { ...CAMERA_PRESETS.boot };
let camTarget = { ...CAMERA_PRESETS.boot };

function setCameraPreset(presetKey) {
  if (CAMERA_PRESETS[presetKey]) {
    camTarget = { ...CAMERA_PRESETS[presetKey] };
  }
}

// Diseño de las Torres 3D vistas desde arriba (perspectiva cenital de 1 punto de fuga)
// zTop pequeño = torre muy alta (cerca de la cámara, gris-plata iluminado)
// zTop grande  = bloque profundo sumergido en la nebulosa azul
const TOWER_LAYOUT = [
  // Clúster imponente izquierdo (torres altas gris-azulado claro como en la imagen)
  { x: -520, y: -290, w: 72, h: 72, zTop: 290, zBot: 950, tone: 0.92, glass: false },
  { x: -360, y: -330, w: 68, h: 68, zTop: 320, zBot: 950, tone: 0.78, glass: false },
  { x: -530, y: -115, w: 66, h: 66, zTop: 240, zBot: 950, tone: 1.05, glass: false },
  { x: -380, y: -105, w: 66, h: 66, zTop: 255, zBot: 950, tone: 0.98, glass: false },
  { x: -490, y: 65,   w: 68, h: 68, zTop: 230, zBot: 950, tone: 1.0,  glass: false },
  { x: -520, y: 215,  w: 74, h: 74, zTop: 220, zBot: 950, tone: 0.94, glass: false },
  { x: -245, y: -120, w: 54, h: 54, zTop: 420, zBot: 950, tone: 0.72, glass: false },

  // Bloques superiores y cubo translúcido central-superior (como el cristal donde pasa el orbe rosa)
  { x: -75,  y: -310, w: 58, h: 58, zTop: 430, zBot: 950, tone: 0.58, glass: false },
  { x: -45,  y: -440, w: 62, h: 62, zTop: 490, zBot: 950, tone: 0.42, glass: false },
  { x: 95,   y: -185, w: 78, h: 78, zTop: 330, zBot: 760, tone: 0.65, glass: true },

  // Clúster superior derecho y derecho
  { x: 385,  y: -360, w: 68, h: 68, zTop: 330, zBot: 950, tone: 0.74, glass: false },
  { x: 470,  y: -245, w: 76, h: 76, zTop: 270, zBot: 950, tone: 0.88, glass: false },
  { x: 590,  y: -285, w: 72, h: 72, zTop: 225, zBot: 820, tone: 0.82, glass: true },
  { x: 520,  y: 300,  w: 82, h: 82, zTop: 250, zBot: 860, tone: 0.78, glass: true },
  { x: 350,  y: 355,  w: 58, h: 58, zTop: 480, zBot: 950, tone: 0.45, glass: false },

  // Bloques sumergidos en la nebulosa central e inferior
  { x: -215, y: 175,  w: 54, h: 54, zTop: 520, zBot: 980, tone: 0.48, glass: false },
  { x: -315, y: 275,  w: 52, h: 52, zTop: 590, zBot: 980, tone: 0.34, glass: false },
  { x: 185,  y: 205,  w: 60, h: 60, zTop: 510, zBot: 980, tone: 0.52, glass: false },
  { x: -45,  y: 375,  w: 56, h: 56, zTop: 500, zBot: 980, tone: 0.50, glass: false },
  { x: 145,  y: 390,  w: 54, h: 54, zTop: 640, zBot: 980, tone: 0.25, glass: false },
  { x: -560, y: 380,  w: 70, h: 70, zTop: 350, zBot: 950, tone: 0.55, glass: true },
];

const towers3D = TOWER_LAYOUT.map((t, i) => ({
  ...t,
  bobPhase: i * 0.85,
  bobSpeed: 0.35 + (i % 4) * 0.12,
  hoverEnergy: 0,
  pulseEnergy: 0,
  lastScreenX: 0,
  lastScreenY: 0,
}));

// Al hacer clic sobre una torre 3D iluminada, emite un pulso de cristal y se eleva
window.addEventListener('mousedown', (e) => {
  let closestTower = null;
  let minD = 95;
  towers3D.forEach((t) => {
    const d = Math.hypot(e.clientX - t.lastScreenX, e.clientY - t.lastScreenY);
    if (d < minD) {
      minD = d;
      closestTower = t;
    }
  });
  if (closestTower && closestTower.hoverEnergy > 0.15) {
    closestTower.pulseEnergy = 1.0;
    spawnCrystalRipple(closestTower.lastScreenX, closestTower.lastScreenY);
  }
});

// Nubes de la nebulosa azul profundo en el centro del abismo
const nebulaClouds = [
  { x: 0.48, y: 0.48, r: 0.46, alpha: 0.48, speed: 0.0008, phase: 0.0 },
  { x: 0.56, y: 0.54, r: 0.36, alpha: 0.42, speed: -0.0011, phase: 1.7 },
  { x: 0.40, y: 0.36, r: 0.34, alpha: 0.35, speed: 0.0009, phase: 3.1 },
  { x: 0.52, y: 0.65, r: 0.32, alpha: 0.32, speed: -0.0007, phase: 4.5 },
];

// Los Orbes flotantes con estelas largas y curvas (Verde, Azul, Rosa/Magenta, Rojo + Cian)
const floatingOrbs = [
  {
    name: 'green',
    core: '#ffffff',
    glow: '#22ff66',
    rgb: '34, 255, 102',
    cx: -0.18,
    cy: 0.02,
    rx: 0.26,
    ry: 0.16,
    freqX: 0.72,
    freqY: 1.05,
    phaseX: 0.4,
    phaseY: 1.9,
    speed: 0.013,
    trail: [],
    maxTrail: 68,
  },
  {
    name: 'blue',
    core: '#ffffff',
    glow: '#4f7cff',
    rgb: '79, 124, 255',
    cx: -0.02,
    cy: 0.22,
    rx: 0.22,
    ry: 0.25,
    freqX: 0.88,
    freqY: 0.64,
    phaseX: 2.1,
    phaseY: 0.5,
    speed: 0.012,
    trail: [],
    maxTrail: 72,
  },
  {
    name: 'pink',
    core: '#ffffff',
    glow: '#ff42db',
    rgb: '255, 66, 219',
    cx: 0.12,
    cy: -0.18,
    rx: 0.24,
    ry: 0.15,
    freqX: 0.95,
    freqY: 1.25,
    phaseX: 4.0,
    phaseY: 2.8,
    speed: 0.014,
    trail: [],
    maxTrail: 70,
  },
  {
    name: 'red',
    core: '#ffffff',
    glow: '#ff2a4b',
    rgb: '255, 42, 75',
    cx: 0.28,
    cy: 0.06,
    rx: 0.22,
    ry: 0.20,
    freqX: 0.68,
    freqY: 0.92,
    phaseX: 5.2,
    phaseY: 1.1,
    speed: 0.0125,
    trail: [],
    maxTrail: 68,
  },
  {
    name: 'violetSub',
    core: '#ffd6ff',
    glow: '#c084fc',
    rgb: '192, 132, 252',
    cx: 0.07,
    cy: -0.24,
    rx: 0.14,
    ry: 0.09,
    freqX: 1.15,
    freqY: 1.4,
    phaseX: 3.6,
    phaseY: 2.4,
    speed: 0.0135,
    trail: [],
    maxTrail: 45,
  },
];

let timeTick = 0;

// Pre-calentar las estelas curvas de los orbes para que aparezcan completas desde el primer instante
for (let step = 0; step < 68; step++) {
  timeTick += 0.014;
  floatingOrbs.forEach((orb) => {
    const t = timeTick * (orb.speed / 0.013);
    const ox =
      width * (0.5 + orb.cx) +
      Math.sin(t * orb.freqX + orb.phaseX) * (width * orb.rx) +
      Math.cos(t * 0.45 + orb.phaseY) * 42;
    const oy =
      height * (0.5 + orb.cy) +
      Math.cos(t * orb.freqY + orb.phaseY) * (height * orb.ry) +
      Math.sin(t * 0.55 + orb.phaseX) * 32;
    orb.trail.push({ x: ox, y: oy });
  });
}

function drawQuad(p0, p1, p2, p3, fillStyle, strokeStyle, lineWidth = 0.6) {
  ctx.beginPath();
  ctx.moveTo(p0.sx, p0.sy);
  ctx.lineTo(p1.sx, p1.sy);
  ctx.lineTo(p2.sx, p2.sy);
  ctx.lineTo(p3.sx, p3.sy);
  ctx.closePath();
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function renderBackground() {
  if (transitionImpulse > 0.01) {
    transitionImpulse *= 0.94;
  } else {
    transitionImpulse = 0;
  }
  const effectiveSpeed = orbSpeedMultiplier + transitionImpulse;
  timeTick += 0.014 * effectiveSpeed;

  if (isEntered && cameraDiveProgress < 1) {
    cameraDiveProgress = Math.min(1, cameraDiveProgress + 0.02);
  }
  const diveEase = 1 - Math.pow(1 - cameraDiveProgress, 3);

  const targetMX = (mouse.x / width - 0.5) * 2;
  const targetMY = (mouse.y / height - 0.5) * 2;
  mouse.smoothX += (targetMX - mouse.smoothX) * 0.045;
  mouse.smoothY += (targetMY - mouse.smoothY) * 0.045;

  // 1. Fondo negro abismal en los bordes
  ctx.fillStyle = '#02040a';
  ctx.fillRect(0, 0, width, height);

  // 2. Nebulosa azul profundo arremolinándose en el centro (reacciona a la cámara)
  nebulaClouds.forEach((n) => {
    n.phase += n.speed * orbSpeedMultiplier * 60;
    const nx =
      width * n.x +
      Math.cos(n.phase) * 45 -
      mouse.smoothX * 18 +
      camState.vpShiftX * 0.55;
    const ny =
      height * n.y +
      Math.sin(n.phase * 0.8) * 35 -
      mouse.smoothY * 18 +
      camState.vpShiftY * 0.55;
    const nr = Math.max(width, height) * n.r;

    const grad = ctx.createRadialGradient(nx, ny, nr * 0.04, nx, ny, nr);
    grad.addColorStop(0, `hsla(${themeHue}, 92%, 30%, ${n.alpha})`);
    grad.addColorStop(0.45, `hsla(${themeHue + 6}, 88%, 16%, ${n.alpha * 0.65})`);
    grad.addColorStop(1, 'rgba(2, 4, 10, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  });

  // 3. Interpolar suavemente la Cámara 3D Dinámica hacia el objetivo de la sección actual
  const lerpFactor = 0.042;
  camState.fov += (camTarget.fov - camState.fov) * lerpFactor;
  camState.panX += (camTarget.panX - camState.panX) * lerpFactor;
  camState.panY += (camTarget.panY - camState.panY) * lerpFactor;
  camState.roll += (camTarget.roll - camState.roll) * lerpFactor;
  camState.vpShiftX += (camTarget.vpShiftX - camState.vpShiftX) * lerpFactor;
  camState.vpShiftY += (camTarget.vpShiftY - camState.vpShiftY) * lerpFactor;
  camState.orbSpread += (camTarget.orbSpread - camState.orbSpread) * lerpFactor;

  const responsiveScale = Math.min(width / 1280, height / 768);
  const fov = camState.fov * Math.max(0.72, responsiveScale);
  const vpX =
    width * 0.5 +
    camState.vpShiftX +
    mouse.smoothX * 38 +
    Math.cos(timeTick * 0.35) * 10;
  const vpY =
    height * 0.5 +
    camState.vpShiftY +
    mouse.smoothY * 32 +
    Math.sin(timeTick * 0.3) * 8;
  const camOffsetX = camState.panX + mouse.smoothX * 42;
  const camOffsetY = camState.panY + mouse.smoothY * 34;
  const cosRoll = Math.cos(camState.roll);
  const sinRoll = Math.sin(camState.roll);

  function projectTopDown(wx, wy, wz) {
    const dx = wx - camOffsetX;
    const dy = wy - camOffsetY;
    const rx = dx * cosRoll - dy * sinRoll;
    const ry = dx * sinRoll + dy * cosRoll;
    const s = fov / wz;
    return {
      sx: vpX + rx * s,
      sy: vpY + ry * s,
    };
  }

  // Preparar, calcular hover 3D del cursor y ordenar las torres
  const sortedTowers = towers3D
    .map((t) => {
      const bob = Math.sin(timeTick * t.bobSpeed + t.bobPhase) * 9;
      const baseZTop = t.zTop + bob;

      // Posición proyectada del centro de la cara superior para detectar hover del mouse
      const previewCenter = projectTopDown(t.x, t.y, baseZTop);
      t.lastScreenX = previewCenter.sx;
      t.lastScreenY = previewCenter.sy;

      const hitRadius = Math.max(t.w, t.h) * (fov / baseZTop) * 1.45;
      const distMouse = Math.hypot(mouse.x - previewCenter.sx, mouse.y - previewCenter.sy);
      const targetHover = distMouse < hitRadius ? Math.min(1, (1 - distMouse / hitRadius) * 1.45) : 0;

      t.hoverEnergy += (targetHover - t.hoverEnergy) * 0.14;
      if (t.pulseEnergy > 0.01) {
        t.pulseEnergy *= 0.91;
      } else {
        t.pulseEnergy = 0;
      }

      const activeBoost = Math.min(1.25, t.hoverEnergy + t.pulseEnergy * 0.65);
      // Elevar físicamente la torre hacia la cámara en 3D cuando el cursor pasa por encima
      const zTop = Math.max(145, baseZTop - activeBoost * 44);
      const zBot = t.zBot;
      const distFromCenter = Math.hypot(t.x - camOffsetX, t.y - camOffsetY);
      return { t, zTop, zBot, activeBoost, sortKey: zTop * 2.5 - distFromCenter * 0.35 };
    })
    .sort((a, b) => b.sortKey - a.sortKey);

  // Dibujar cada monolito 3D
  sortedTowers.forEach(({ t, zTop, zBot, activeBoost }) => {
    const x0 = t.x - t.w;
    const x1 = t.x + t.w;
    const y0 = t.y - t.h;
    const y1 = t.y + t.h;

    // 4 esquinas de la cara superior (cerca de cámara) y 4 de la base (en el abismo)
    const top = [
      projectTopDown(x0, y0, zTop), // 0: TL
      projectTopDown(x1, y0, zTop), // 1: TR
      projectTopDown(x1, y1, zTop), // 2: BR
      projectTopDown(x0, y1, zTop), // 3: BL
    ];
    const bot = [
      projectTopDown(x0, y0, zBot), // 0: TL
      projectTopDown(x1, y0, zBot), // 1: TR
      projectTopDown(x1, y1, zBot), // 2: BR
      projectTopDown(x0, y1, zBot), // 3: BL
    ];

    // Las 4 paredes laterales que caen hacia el punto de fuga central
    const walls = [
      {
        // Pared superior (visible si la torre está abajo del centro)
        visible: t.glass || y0 - camOffsetY > 0,
        pts: [top[0], top[1], bot[1], bot[0]],
        light: 36 * t.tone + activeBoost * 16,
      },
      {
        // Pared inferior (visible si la torre está arriba del centro)
        visible: t.glass || y1 - camOffsetY < 0,
        pts: [top[3], top[2], bot[2], bot[3]],
        light: 18 * t.tone + activeBoost * 12,
      },
      {
        // Pared izquierda (visible si la torre está a la derecha del centro)
        visible: t.glass || x0 - camOffsetX > 0,
        pts: [top[0], top[3], bot[3], bot[0]],
        light: 32 * t.tone + activeBoost * 15,
      },
      {
        // Pared derecha (visible si la torre está a la izquierda del centro)
        visible: t.glass || x1 - camOffsetX < 0,
        pts: [top[1], top[2], bot[2], bot[1]],
        light: 24 * t.tone + activeBoost * 14,
      },
    ];

    if (t.glass) {
      // Cubo de cristal translúcido (se ilumina intensamente al pasar el cursor)
      const gAlpha = 0.18 + activeBoost * 0.22;
      const gStroke = 0.24 + activeBoost * 0.55;
      walls.forEach((w) => {
        drawQuad(
          w.pts[0],
          w.pts[1],
          w.pts[2],
          w.pts[3],
          `hsla(${themeHue + 6}, ${45 + activeBoost * 35}%, ${24 + activeBoost * 18}%, ${gAlpha})`,
          `hsla(${themeHue - 8}, 85%, ${65 + activeBoost * 20}%, ${gStroke})`,
          0.8 + activeBoost * 0.7
        );
      });
      drawQuad(
        top[0],
        top[1],
        top[2],
        top[3],
        `hsla(${themeHue + 2}, ${45 + activeBoost * 40}%, ${30 + activeBoost * 24}%, ${gAlpha + 0.06})`,
        `hsla(${themeHue - 12}, 95%, ${72 + activeBoost * 22}%, ${gStroke + 0.15})`,
        0.95 + activeBoost * 0.9
      );
    } else {
      // Monolito sólido arquitectónico (reacciona elevándose e iluminando sus caras y aristas)
      const baseSat = t.zTop > 440 ? 34 : 18;
      const sat = Math.min(82, Math.round(baseSat + activeBoost * 45));

      walls.forEach((w) => {
        if (!w.visible) return;
        const gx0 = (w.pts[0].sx + w.pts[1].sx) * 0.5;
        const gy0 = (w.pts[0].sy + w.pts[1].sy) * 0.5;
        const gx1 = (w.pts[2].sx + w.pts[3].sx) * 0.5;
        const gy1 = (w.pts[2].sy + w.pts[3].sy) * 0.5;

        const wGrad = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
        wGrad.addColorStop(0, `hsla(${themeHue - 6}, ${sat}%, ${Math.min(72, w.light + 8)}%, 0.98)`);
        wGrad.addColorStop(0.55, `hsla(${themeHue + 2}, ${sat + 8}%, ${Math.max(8, w.light - 6)}%, 0.92)`);
        wGrad.addColorStop(1, 'rgba(3, 7, 18, 0.08)');

        drawQuad(
          w.pts[0],
          w.pts[1],
          w.pts[2],
          w.pts[3],
          wGrad,
          `hsla(${themeHue - 8}, ${sat}%, ${Math.min(78, w.light + activeBoost * 25)}%, ${0.35 + activeBoost * 0.45})`,
          0.5 + activeBoost * 0.65
        );
      });

      // Cara superior sólida con gradiente sutil de iluminación y borde reactivo al hover
      const topGrad = ctx.createLinearGradient(top[0].sx, top[0].sy, top[2].sx, top[2].sy);
      const topL1 = Math.min(88, Math.round(66 * t.tone + activeBoost * 18));
      const topL2 = Math.min(78, Math.round(50 * t.tone + activeBoost * 16));
      topGrad.addColorStop(0, `hsla(${themeHue - 8}, ${sat}%, ${topL1}%, 0.98)`);
      topGrad.addColorStop(1, `hsla(${themeHue - 2}, ${sat + 5}%, ${topL2}%, 0.98)`);

      drawQuad(
        top[0],
        top[1],
        top[2],
        top[3],
        topGrad,
        `hsla(${themeHue - 12}, ${28 + activeBoost * 65}%, ${Math.min(94, topL1 + 10)}%, ${0.45 + activeBoost * 0.52})`,
        0.75 + activeBoost * 1.15
      );
    }
  });

  // 4. Dibujar los Orbes de Luz (Verde, Azul, Rosa/Magenta y Rojo) con estelas largas y curvas
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  floatingOrbs.forEach((orb) => {
    const t = timeTick * (orb.speed / 0.013);
    // Trayectoria curva orgánica que acompaña el movimiento de cámara
    const ox =
      width * (0.5 + orb.cx * camState.orbSpread) +
      camState.vpShiftX * 0.6 +
      Math.sin(t * orb.freqX + orb.phaseX) * (width * orb.rx * camState.orbSpread) +
      Math.cos(t * 0.45 + orb.phaseY) * 42 -
      mouse.smoothX * 22;
    const oy =
      height * (0.5 + orb.cy * camState.orbSpread) +
      camState.vpShiftY * 0.6 +
      Math.cos(t * orb.freqY + orb.phaseY) * (height * orb.ry * camState.orbSpread) +
      Math.sin(t * 0.55 + orb.phaseX) * 32 -
      mouse.smoothY * 18;

    orb.trail.push({ x: ox, y: oy });
    if (orb.trail.length > orb.maxTrail) {
      orb.trail.shift();
    }

    // Dibujar la estela curva ahusada (más fina y transparente en la cola, intensa en la cabeza)
    const len = orb.trail.length;
    if (len > 3) {
      for (let i = 1; i < len; i++) {
        const ratio = i / len;
        const alpha = Math.pow(ratio, 2.2) * 0.88;
        const lineW = 0.3 + Math.pow(ratio, 1.7) * 2.5;

        ctx.beginPath();
        ctx.moveTo(orb.trail[i - 1].x, orb.trail[i - 1].y);
        ctx.lineTo(orb.trail[i].x, orb.trail[i].y);
        ctx.strokeStyle = `rgba(${orb.rgb}, ${alpha})`;
        ctx.lineWidth = lineW;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    }

    // Halo exterior suave del color del orbe
    const outerGlow = ctx.createRadialGradient(ox, oy, 1, ox, oy, 22);
    outerGlow.addColorStop(0, `rgba(${orb.rgb}, 0.95)`);
    outerGlow.addColorStop(0.35, `rgba(${orb.rgb}, 0.35)`);
    outerGlow.addColorStop(1, `rgba(${orb.rgb}, 0)`);

    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(ox, oy, 22, 0, Math.PI * 2);
    ctx.fill();

    // Núcleo blanco brillante puntual (como en la imagen de referencia)
    ctx.fillStyle = orb.core;
    ctx.beginPath();
    ctx.arc(ox, oy, 2.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Ondas expansivas sutiles al cambiar de sección
  for (let i = crystalRipples.length - 1; i >= 0; i--) {
    const rp = crystalRipples[i];
    rp.r += 14;
    rp.alpha *= 0.955;
    ctx.beginPath();
    ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    ctx.strokeStyle = `hsla(${themeHue - 10}, 95%, 72%, ${rp.alpha * 0.6})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    if (rp.alpha < 0.02 || rp.r > rp.maxR) {
      crystalRipples.splice(i, 1);
    }
  }

  // Actualizar posición suavizada del aro minimalista del cursor y destellos en bordes
  updateCursorVisuals();
  renderEdgeParticles();

  ctx.restore();
  requestAnimationFrame(renderBackground);
}

// ============================================================================
// 3.5 EFECTO MINIMALISTA DE MOUSE (ARO SUTIL + SPOTLIGHT EN TARJETAS)
// ============================================================================
const cursorRing = document.getElementById('cursor-ring');
const cursorPos = { ringX: width / 2, ringY: height / 2 };

// ============================================================================
// 3.6 DESTELLOS GEOMÉTRICOS EN BORDES DE PANTALLA (LIGERO · SOLO MOUSE DESKTOP)
// ============================================================================
const edgeCanvas = document.getElementById('edge-particles-canvas');
const edgeCtx = edgeCanvas ? edgeCanvas.getContext('2d') : null;
const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

const EDGE_ZONE = 64; // Distancia en px desde cualquier borde para activar los destellos
const MAX_EDGE_SHARDS = 26;
const edgeShards = [];
const edgeState = {
  inViewport: false,
  lastX: width / 2,
  lastY: height / 2,
  moveSpeed: 0,
  spawnCarry: 0,
  glow: { left: 0, right: 0, top: 0, bottom: 0 },
  dirty: false,
};

function resizeEdgeCanvas() {
  if (!edgeCanvas) return;
  // Resolución 1:1 (igual que #ps2-canvas) para minimizar píxeles limpiados por frame
  edgeCanvas.width = window.innerWidth;
  edgeCanvas.height = window.innerHeight;
}
resizeEdgeCanvas();
window.addEventListener('resize', resizeEdgeCanvas);

function spawnEdgeShard(edge, anchorPos, intensity, speedBoost) {
  if (edgeShards.length >= MAX_EDGE_SHARDS) return;

  const spreadPos = (Math.random() - 0.5) * (80 + intensity * 100);
  const lateralDrift = (Math.random() - 0.5) * (0.9 + speedBoost * 0.6);
  const inwardSpeed = 1.6 + Math.random() * 2.4 + intensity * 1.4 + speedBoost * 0.7;

  let x = 0;
  let y = 0;
  let vx = 0;
  let vy = 0;

  if (edge === 'left') {
    x = 1;
    y = Math.max(8, Math.min(height - 8, anchorPos + spreadPos));
    vx = inwardSpeed;
    vy = lateralDrift;
  } else if (edge === 'right') {
    x = width - 1;
    y = Math.max(8, Math.min(height - 8, anchorPos + spreadPos));
    vx = -inwardSpeed;
    vy = lateralDrift;
  } else if (edge === 'top') {
    x = Math.max(8, Math.min(width - 8, anchorPos + spreadPos));
    y = 1;
    vx = lateralDrift;
    vy = inwardSpeed;
  } else {
    x = Math.max(8, Math.min(width - 8, anchorPos + spreadPos));
    y = height - 1;
    vx = lateralDrift;
    vy = -inwardSpeed;
  }

  const r = Math.random();
  const kind = r < 0.58 ? 0 : r < 0.86 ? 1 : 2; // 0: línea, 1: rombo, 2: cuadro
  const maxLife = 24 + Math.random() * 24;

  edgeShards.push({
    kind,
    x,
    y,
    vx,
    vy,
    size: kind === 0 ? 11 + Math.random() * 14 : 3.2 + Math.random() * 3.2,
    rot: Math.random() * Math.PI,
    rotSpeed: (Math.random() - 0.5) * 0.075,
    life: maxLife,
    maxLife,
    brightCore: Math.random() < 0.35,
  });
}

function renderEdgeParticles() {
  if (!edgeCtx || !isFinePointer) return;

  let tLeft = 0;
  let tRight = 0;
  let tTop = 0;
  let tBottom = 0;

  if (edgeState.inViewport) {
    const dLeft = mouse.x;
    const dRight = width - mouse.x;
    const dTop = mouse.y;
    const dBottom = height - mouse.y;

    if (dLeft < EDGE_ZONE) tLeft = Math.pow(1 - dLeft / EDGE_ZONE, 1.5);
    if (dRight < EDGE_ZONE) tRight = Math.pow(1 - dRight / EDGE_ZONE, 1.5);
    if (dTop < EDGE_ZONE) tTop = Math.pow(1 - dTop / EDGE_ZONE, 1.5);
    if (dBottom < EDGE_ZONE) tBottom = Math.pow(1 - dBottom / EDGE_ZONE, 1.5);
  }

  edgeState.glow.left += (tLeft - edgeState.glow.left) * 0.16;
  edgeState.glow.right += (tRight - edgeState.glow.right) * 0.16;
  edgeState.glow.top += (tTop - edgeState.glow.top) * 0.16;
  edgeState.glow.bottom += (tBottom - edgeState.glow.bottom) * 0.16;

  if (edgeState.glow.left < 0.006) edgeState.glow.left = 0;
  if (edgeState.glow.right < 0.006) edgeState.glow.right = 0;
  if (edgeState.glow.top < 0.006) edgeState.glow.top = 0;
  if (edgeState.glow.bottom < 0.006) edgeState.glow.bottom = 0;

  const maxGlow = Math.max(
    edgeState.glow.left,
    edgeState.glow.right,
    edgeState.glow.top,
    edgeState.glow.bottom
  );

  // Emisión moderada (máx 1 partícula por frame para evitar picos de CPU)
  const speedBoost = Math.min(1.6, edgeState.moveSpeed / 22);
  edgeState.moveSpeed *= 0.8;

  const strongest = Math.max(tLeft, tRight, tTop, tBottom);
  if (strongest > 0) {
    const animMult = Math.max(0.65, Math.min(1.35, orbSpeedMultiplier));
    edgeState.spawnCarry += (0.14 + strongest * 0.32 + speedBoost * 0.15) * animMult;
    if (edgeState.spawnCarry >= 1) {
      edgeState.spawnCarry -= 1;
      if (tLeft >= tRight && tLeft >= tTop && tLeft >= tBottom) {
        spawnEdgeShard('left', mouse.y, tLeft, speedBoost);
      } else if (tRight >= tTop && tRight >= tBottom) {
        spawnEdgeShard('right', mouse.y, tRight, speedBoost);
      } else if (tTop >= tBottom) {
        spawnEdgeShard('top', mouse.x, tTop, speedBoost);
      } else {
        spawnEdgeShard('bottom', mouse.x, tBottom, speedBoost);
      }
    }
  } else {
    edgeState.spawnCarry = 0;
  }

  // Sin partículas ni resplandor: limpiar una sola vez y no dibujar nada (0% CPU)
  if (edgeShards.length === 0 && maxGlow === 0) {
    if (edgeState.dirty) {
      edgeCtx.clearRect(0, 0, width, height);
      edgeState.dirty = false;
    }
    return;
  }

  edgeState.dirty = true;
  edgeCtx.clearRect(0, 0, width, height);
  edgeCtx.globalCompositeOperation = 'lighter';

  const h = themeHue - 8;

  // 1. Filamento luminoso ligero (sin allocar gradientes por frame)
  const drawEdgeBeam = (edge, gVal) => {
    if (gVal <= 0.01) return;
    const span = 115 + gVal * 75;
    const innerSpan = span * 0.48;
    const alphaOuter = 0.24 * gVal;
    const alphaCore = 0.62 * gVal;

    if (edge === 'left' || edge === 'right') {
      const xOuter = edge === 'left' ? 0 : width - 2;
      const xEdge = edge === 'left' ? 0 : width;
      const dir = edge === 'left' ? 1 : -1;

      edgeCtx.fillStyle = `hsla(${h}, 95%, 68%, ${alphaOuter})`;
      edgeCtx.fillRect(xOuter, mouse.y - span, 2, span * 2);

      edgeCtx.fillStyle = `hsla(${h}, 100%, 82%, ${alphaCore})`;
      edgeCtx.fillRect(xOuter, mouse.y - innerSpan, 2, innerSpan * 2);

      edgeCtx.strokeStyle = `hsla(${h}, 100%, 85%, ${alphaCore})`;
      edgeCtx.lineWidth = 1;
      edgeCtx.beginPath();
      edgeCtx.moveTo(xEdge, mouse.y);
      edgeCtx.lineTo(xEdge + dir * (9 + gVal * 8), mouse.y);
      edgeCtx.stroke();
    } else {
      const yOuter = edge === 'top' ? 0 : height - 2;
      const yEdge = edge === 'top' ? 0 : height;
      const dir = edge === 'top' ? 1 : -1;

      edgeCtx.fillStyle = `hsla(${h}, 95%, 68%, ${alphaOuter})`;
      edgeCtx.fillRect(mouse.x - span, yOuter, span * 2, 2);

      edgeCtx.fillStyle = `hsla(${h}, 100%, 82%, ${alphaCore})`;
      edgeCtx.fillRect(mouse.x - innerSpan, yOuter, innerSpan * 2, 2);

      edgeCtx.strokeStyle = `hsla(${h}, 100%, 85%, ${alphaCore})`;
      edgeCtx.lineWidth = 1;
      edgeCtx.beginPath();
      edgeCtx.moveTo(mouse.x, yEdge);
      edgeCtx.lineTo(mouse.x, yEdge + dir * (9 + gVal * 8));
      edgeCtx.stroke();
    }
  };

  drawEdgeBeam('left', edgeState.glow.left);
  drawEdgeBeam('right', edgeState.glow.right);
  drawEdgeBeam('top', edgeState.glow.top);
  drawEdgeBeam('bottom', edgeState.glow.bottom);

  // 2. Actualizar y dibujar destellos geométricos (sin gradientes ni save/restore por partícula)
  const stepMult = Math.max(0.65, Math.min(1.35, orbSpeedMultiplier));
  edgeCtx.lineWidth = 1.1;

  for (let i = edgeShards.length - 1; i >= 0; i--) {
    const p = edgeShards[i];
    p.x += p.vx * stepMult;
    p.y += p.vy * stepMult;
    p.vx *= 0.962;
    p.vy *= 0.962;
    p.rot += p.rotSpeed * stepMult;
    p.life -= stepMult;

    if (p.life <= 0) {
      edgeShards[i] = edgeShards[edgeShards.length - 1];
      edgeShards.pop();
      continue;
    }

    const t = p.life / p.maxLife;
    const fadeIn = t > 0.85 ? (1 - t) / 0.15 : 1;
    const alpha = fadeIn * t * t;

    edgeCtx.strokeStyle = p.brightCore
      ? `rgba(255, 255, 255, ${alpha * 0.88})`
      : `hsla(${h}, 98%, 78%, ${alpha * 0.84})`;

    if (p.kind === 0) {
      const speed = Math.hypot(p.vx, p.vy) || 1;
      const scale = (p.size * (0.45 + t * 0.65)) / speed;
      edgeCtx.beginPath();
      edgeCtx.moveTo(p.x - p.vx * scale, p.y - p.vy * scale);
      edgeCtx.lineTo(p.x, p.y);
      edgeCtx.stroke();
    } else {
      const s = p.size * (0.55 + t * 0.5);
      const c = Math.cos(p.rot);
      const sn = Math.sin(p.rot);

      edgeCtx.beginPath();
      if (p.kind === 1) {
        // Rombo rotado
        const rx = s * 0.66;
        edgeCtx.moveTo(p.x + sn * s, p.y - c * s);
        edgeCtx.lineTo(p.x + c * rx, p.y + sn * rx);
        edgeCtx.lineTo(p.x - sn * s, p.y + c * s);
        edgeCtx.lineTo(p.x - c * rx, p.y - sn * rx);
      } else {
        // Micro-cuadro rotado
        const hs = s * 0.58;
        const cx = c * hs;
        const sx = sn * hs;
        edgeCtx.moveTo(p.x - cx + sx, p.y - sx - cx);
        edgeCtx.lineTo(p.x + cx + sx, p.y + sx - cx);
        edgeCtx.lineTo(p.x + cx - sx, p.y + sx + cx);
        edgeCtx.lineTo(p.x - cx - sx, p.y - sx + cx);
      }
      edgeCtx.closePath();
      edgeCtx.fillStyle = `hsla(${h}, 92%, 68%, ${alpha * 0.2})`;
      edgeCtx.fill();
      edgeCtx.stroke();
    }
  }

  edgeCtx.globalCompositeOperation = 'source-over';
}

const HOVER_INTERACTIVE_SELECTOR =
  'button, a, .media-slot-card, .save-block, .config-row, .cert-card, .ps2-tag, input, textarea';
const SPOTLIGHT_CARD_SELECTOR =
  '.profile-holo-card, .ps2-menu-item, .media-slot-card, .save-block, .save-inspector, .sys-box, .cert-card, .config-row';

function updateCursorVisuals() {
  if (!cursorRing) return;
  cursorPos.ringX += (mouse.x - cursorPos.ringX) * 0.28;
  cursorPos.ringY += (mouse.y - cursorPos.ringY) * 0.28;
  cursorRing.style.transform = `translate3d(${cursorPos.ringX}px, ${cursorPos.ringY}px, 0)`;
}

window.addEventListener('mousemove', (e) => {
  document.body.classList.add('mouse-active');
  edgeState.inViewport = true;
  edgeState.moveSpeed = Math.min(48, Math.hypot(e.clientX - edgeState.lastX, e.clientY - edgeState.lastY));
  edgeState.lastX = e.clientX;
  edgeState.lastY = e.clientY;

  if (cursorRing) {
    const interactive = e.target?.closest?.(HOVER_INTERACTIVE_SELECTOR);
    cursorRing.classList.toggle('is-hover', Boolean(interactive));
  }
  const card = e.target?.closest?.(SPOTLIGHT_CARD_SELECTOR);
  if (card) {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }
});

window.addEventListener('mousedown', () => {
  cursorRing?.classList.add('is-down');
});

window.addEventListener('mouseup', () => {
  cursorRing?.classList.remove('is-down');
});

document.addEventListener('mouseleave', () => {
  document.body.classList.remove('mouse-active');
  edgeState.inViewport = false;
});

window.addEventListener('blur', () => {
  edgeState.inViewport = false;
});

renderBackground();

// ============================================================================
// 4. CONTROLADOR DE NAVEGACIÓN, IDIOMA (ES/EN) Y FILTROS
// ============================================================================
let currentScreen = 'main';
let currentMemcardType = 'projects';
let currentSelectedCardIdx = 0;
let currentModalMode = 'profile';
let mainMenuIndex = 0;
let browserSlotIndex = 0;
let activeSkillCategory = 'all';

const screens = {
  main: document.getElementById('screen-main'),
  browser: document.getElementById('screen-browser'),
  memcard: document.getElementById('screen-memcard'),
  certs: document.getElementById('screen-certs'),
  config: document.getElementById('screen-config'),
  modal: document.getElementById('screen-modal-view'),
};

const breadcrumbTitle = document.getElementById('breadcrumb-title');

function showToast(msg) {
  const toast = document.getElementById('sys-toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2800);
}

function copyMyEmail() {
  sfx.playSelect();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText('david11duquev@gmail.com').catch(() => {});
  }
  showToast(UI_TEXT[currentLang].emailCopied);
}

document.getElementById('btn-copy-email-main').addEventListener('click', copyMyEmail);
document.getElementById('btn-download-cv-main')?.addEventListener('click', () => {
  sfx.playSelect();
  showToast(UI_TEXT[currentLang].cvDownloading);
});

function switchScreen(target, titleText) {
  Object.values(screens).forEach((s) => s.classList.remove('active'));
  screens[target].classList.add('active');
  currentScreen = target;
  if (titleText) breadcrumbTitle.textContent = titleText;
  spawnCrystalRipple(width * 0.5, height * 0.5);

  // Actualizar objetivo de la Cámara 3D Dinámica según la pantalla
  if (target === 'main') setCameraPreset('main');
  else if (target === 'browser') setCameraPreset('browser');
  else if (target === 'certs') setCameraPreset('certs');
  else if (target === 'config') setCameraPreset('config');
  else if (target === 'memcard') {
    setCameraPreset(currentMemcardType === 'projects' ? 'memcard-projects' : 'memcard-skills');
  } else if (target === 'modal') {
    setCameraPreset(currentModalMode === 'profile' ? 'modal-profile' : 'modal-network');
  }
}

function enterPortfolio() {
  if (isEntered) return;
  isEntered = true;
  setCameraPreset('main');
  sfx.playBootChord();
  document.getElementById('boot-screen').classList.add('fade-out');
  document.getElementById('bios-wrapper').classList.remove('hidden');
}

document.getElementById('btn-start-bios').addEventListener('click', (e) => {
  e.stopPropagation();
  enterPortfolio();
});
document.getElementById('boot-screen').addEventListener('click', enterPortfolio);

function updateClock() {
  const now = new Date();
  document.getElementById('bios-clock').textContent = now.toLocaleTimeString('es-CO', {
    hour12: false,
  });
}
updateClock();
setInterval(updateClock, 1000);

const btnAudioToggle = document.getElementById('btn-audio-toggle');
const cfgAudioVal = document.getElementById('cfg-audio-val');

function toggleAudio() {
  sfx.enabled = !sfx.enabled;
  const t = UI_TEXT[currentLang];
  btnAudioToggle.textContent = sfx.enabled ? t.soundOn : t.soundOff;
  cfgAudioVal.textContent = sfx.enabled ? t.cfgValAudioOn : t.cfgValAudioOff;
  if (sfx.enabled) sfx.playMove();
}
btnAudioToggle.addEventListener('click', toggleAudio);

const btnCrtToggle = document.getElementById('btn-crt-toggle');
const cfgCrtVal = document.getElementById('cfg-crt-val');

function toggleCRT() {
  document.body.classList.toggle('crt-enabled');
  const isOn = document.body.classList.contains('crt-enabled');
  const t = UI_TEXT[currentLang];
  btnCrtToggle.textContent = isOn ? t.crtOn : t.crtOff;
  cfgCrtVal.textContent = isOn ? t.cfgValOn : t.cfgValOff;
  sfx.playSelect();
}
btnCrtToggle.addEventListener('click', toggleCRT);

// Cambio dinámico de idioma (Español <-> Inglés)
function toggleLanguage() {
  sfx.playSelect();
  currentLang = currentLang === 'es' ? 'en' : 'es';
  applyLanguage();
}

document.getElementById('btn-lang-toggle').addEventListener('click', toggleLanguage);

function applyLanguage() {
  const t = UI_TEXT[currentLang];
  document.documentElement.lang = currentLang;

  // Boot screen
  document.getElementById('boot-sub').textContent = t.bootSub;
  document.getElementById('boot-btn-text').textContent = t.bootBtn;
  const bootHintEl = document.getElementById('boot-hint');
  if (bootHintEl) bootHintEl.textContent = t.bootHint;

  // Top bar
  document.getElementById('lang-opt-es')?.classList.toggle('active', currentLang === 'es');
  document.getElementById('lang-opt-en')?.classList.toggle('active', currentLang === 'en');
  btnAudioToggle.textContent = sfx.enabled ? t.soundOn : t.soundOff;
  const isCrtOn = document.body.classList.contains('crt-enabled');
  btnCrtToggle.textContent = isCrtOn ? t.crtOn : t.crtOff;

  // Main profile card
  document.getElementById('holo-tag').textContent = t.holoTag;
  document.getElementById('holo-role').textContent = t.holoRole;
  document.getElementById('holo-bio').textContent = t.holoBio;
  document.getElementById('stat-lbl-1').textContent = t.statLbl1;
  document.getElementById('stat-lbl-2').textContent = t.statLbl2;
  document.getElementById('stat-val-2').textContent = t.statVal2;
  document.getElementById('stat-lbl-3').textContent = t.statLbl3;
  const dlCvMain = document.getElementById('btn-download-cv-main');
  if (dlCvMain) dlCvMain.textContent = t.downloadCvBtn;
  document.getElementById('btn-copy-email-main').textContent = t.copyEmailBtn;

  // Main menu items
  document.getElementById('menu-title-0').textContent = t.menu0Title;
  document.getElementById('menu-sub-0').textContent = t.menu0Sub;
  const menuCertsTitleEl = document.getElementById('menu-title-certs');
  const menuCertsSubEl = document.getElementById('menu-sub-certs');
  if (menuCertsTitleEl) menuCertsTitleEl.textContent = t.menuCertsTitle;
  if (menuCertsSubEl) menuCertsSubEl.textContent = t.menuCertsSub;
  document.getElementById('menu-title-1').textContent = t.menu1Title;
  document.getElementById('menu-sub-1').textContent = t.menu1Sub;
  document.getElementById('menu-title-2').textContent = t.menu2Title;
  document.getElementById('menu-sub-2').textContent = t.menu2Sub;
  document.getElementById('menu-title-3').textContent = t.menu3Title;
  document.getElementById('menu-sub-3').textContent = t.menu3Sub;

  // Browser screen
  document.getElementById('browser-heading').textContent = t.browserHeading;
  document.getElementById('slot1-badge').textContent = t.slot1Badge;
  document.getElementById('slot1-title').textContent = t.slot1Title;
  document.getElementById('slot1-desc').textContent = t.slot1Desc;
  document.getElementById('slot1-foot').textContent = t.slot1Foot;
  document.getElementById('slot2-badge').textContent = t.slot2Badge;
  document.getElementById('slot2-title').textContent = t.slot2Title;
  document.getElementById('slot2-desc').textContent = t.slot2Desc;
  document.getElementById('slot2-foot').textContent = t.slot2Foot;
  document.getElementById('slot3-title').textContent = t.slot3Title;
  document.getElementById('slot3-desc').textContent = t.slot3Desc;
  document.getElementById('slot3-foot').textContent = t.slot3Foot;
  updateSlotDescriptionText();

  // Filter buttons
  document.getElementById('flt-all').textContent = t.fltAll;
  document.getElementById('flt-backend').textContent = t.fltBackend;
  document.getElementById('flt-frontend').textContent = t.fltFrontend;
  document.getElementById('flt-db').textContent = t.fltDb;
  const fltHwEl = document.getElementById('flt-hw');
  if (fltHwEl) fltHwEl.textContent = t.fltHw;
  document.getElementById('flt-ai').textContent = t.fltAi;
  document.getElementById('inspector-level-label').textContent = t.levelLabel;

  // Config screen
  document.getElementById('cfg-title').textContent = t.cfgTitle;
  document.getElementById('cfg-sub').textContent = t.cfgSub;
  document.getElementById('cfg-lbl-lang').textContent = t.cfgLblLang;
  document.getElementById('cfg-lang-val').textContent = t.cfgValLang;
  document.getElementById('cfg-lbl-crt').textContent = t.cfgLblCrt;
  cfgCrtVal.textContent = isCrtOn ? t.cfgValOn : t.cfgValOff;
  document.getElementById('cfg-lbl-theme').textContent = t.cfgLblTheme;
  document.getElementById('cfg-theme-val').textContent = themes[currentThemeIdx][currentLang];
  document.getElementById('cfg-lbl-speed').textContent = t.cfgLblSpeed;
  document.getElementById('cfg-speed-val').textContent = speeds[currentSpeedIdx][currentLang];
  document.getElementById('cfg-lbl-aspect').textContent = t.cfgLblAspect;
  const is43 = document.body.classList.contains('aspect-4-3');
  document.getElementById('cfg-aspect-val').textContent = is43 ? t.cfgValAspect43 : t.cfgValAspect169;
  document.getElementById('cfg-lbl-audio').textContent = t.cfgLblAudio;
  cfgAudioVal.textContent = sfx.enabled ? t.cfgValAudioOn : t.cfgValAudioOff;

  // Footer
  document.getElementById('foot-lbl-enter').textContent = t.footEnter;
  document.getElementById('foot-lbl-back').textContent = t.footBack;
  document.getElementById('foot-lbl-cfg').textContent = t.footCfg;
  document.getElementById('foot-lbl-home').textContent = t.footHome;

  // Re-render active dynamic views
  if (currentScreen === 'main') {
    breadcrumbTitle.textContent = t.mainMenuTitle;
  } else if (currentScreen === 'browser') {
    breadcrumbTitle.textContent = t.browserTitle;
  } else if (currentScreen === 'memcard') {
    openMemoryCard(currentMemcardType, currentSelectedCardIdx, false);
  } else if (currentScreen === 'certs') {
    openCertifications();
  } else if (currentScreen === 'config') {
    breadcrumbTitle.textContent = t.configTitle;
  } else if (currentScreen === 'modal') {
    openSystemModal(currentModalMode);
  }
}

// Menú Principal
const mainMenuItems = Array.from(document.querySelectorAll('.ps2-menu-item'));

function updateMainMenuContextSub() {
  const t = UI_TEXT[currentLang];
  const subs = [t.menu0Sub, t.menuCertsSub, t.menu1Sub, t.menu2Sub, t.menu3Sub];
  const descEl = document.getElementById('menu-active-desc');
  if (descEl) descEl.textContent = subs[mainMenuIndex] || '';
}

function updateMainMenuSelection(idx) {
  mainMenuIndex = (idx + mainMenuItems.length) % mainMenuItems.length;
  mainMenuItems.forEach((item, i) => {
    item.classList.toggle('selected', i === mainMenuIndex);
  });
  updateMainMenuContextSub();
  sfx.playMove();
}

function executeMainMenuAction(action) {
  sfx.playSelect();
  const t = UI_TEXT[currentLang];
  if (action === 'open-browser') {
    switchScreen('browser', t.browserTitle);
  } else if (action === 'open-certs') {
    openCertifications();
  } else if (action === 'open-config') {
    switchScreen('config', t.configTitle);
  } else if (action === 'open-profile') {
    openSystemModal('profile');
  } else if (action === 'open-network') {
    openSystemModal('network');
  }
}

// Vista: Certificaciones a futuro
function openCertifications() {
  const t = UI_TEXT[currentLang];
  const items = PORTFOLIO_DATA.certifications;

  document.getElementById('certs-badge').textContent = t.certsBadge;
  document.getElementById('certs-heading').textContent = t.certsHeading;
  document.getElementById('certs-sub').textContent = t.certsSub;
  document.getElementById('certs-count').textContent = `${items.length} ${t.certsCountSuffix}`;

  const grid = document.getElementById('certs-grid');
  grid.innerHTML = '';

  items.forEach((cert, idx) => {
    const loc = cert[currentLang];
    const card = document.createElement('article');
    card.className = 'cert-card';
    card.style.animation = `cardCascade 0.34s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.06}s both`;
    card.innerHTML = `
      <div class="cert-card-top">
        <div class="cert-card-title-group">
          <div class="cert-icon-box" style="background: ${cert.color}">${cert.icon}</div>
          <div>
            <span class="cert-issuer">${loc.issuer}</span>
            <h4><a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="cert-title-link">${loc.title}</a></h4>
          </div>
        </div>
        <span class="cert-status-pill ${cert.priority ? 'priority' : ''}">${loc.status}</span>
      </div>
      <div class="cert-footer">
        <a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="cert-link-btn">${t.certViewBtn}</a>
      </div>
    `;
    card.addEventListener('mouseenter', () => sfx.playMove());
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        sfx.playSelect();
        return;
      }
      sfx.playSelect();
      window.open(cert.url, '_blank', 'noopener,noreferrer');
    });
    grid.appendChild(card);
  });

  switchScreen('certs', t.certsTitle);
}

mainMenuItems.forEach((item, idx) => {
  item.addEventListener('mouseenter', () => updateMainMenuSelection(idx));
  item.addEventListener('click', () => executeMainMenuAction(item.dataset.action));
});

// Selección de Categorías (Proyectos / Habilidades / Proyecto Destacado)
const slotCards = Array.from(document.querySelectorAll('.media-slot-card'));
const slotDesc = document.getElementById('slot-description');

function updateSlotDescriptionText() {
  const t = UI_TEXT[currentLang];
  const map = {
    projects: t.slotDescProjects,
    skills: t.slotDescSkills,
    disc: t.slotDescDisc,
  };
  const slotKey = slotCards[browserSlotIndex].dataset.slot;
  slotDesc.textContent = map[slotKey] || '';
}

function updateSlotSelection(idx) {
  browserSlotIndex = (idx + slotCards.length) % slotCards.length;
  slotCards.forEach((c, i) => c.classList.toggle('selected', i === browserSlotIndex));
  updateSlotDescriptionText();
  sfx.playMove();
}

function openSelectedSlot(slotKey) {
  if (slotKey === 'disc') {
    sfx.playMove();
    showToast(UI_TEXT[currentLang].comingSoonToast);
    return;
  }
  sfx.playSelect();
  openMemoryCard(slotKey, 0, true);
}

slotCards.forEach((card, idx) => {
  card.addEventListener('mouseenter', () => updateSlotSelection(idx));
  card.addEventListener('click', () => openSelectedSlot(card.dataset.slot));
});

// Filtros por categoría en la pantalla de Habilidades
const filterContainer = document.getElementById('skill-category-filters');
const filterBtns = Array.from(document.querySelectorAll('.cat-filter-btn'));

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    sfx.playSelect();
    activeSkillCategory = btn.dataset.cat;
    filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    renderCardsGrid('skills', 0);
  });
});

// Vista interior de Proyectos o Habilidades
function openMemoryCard(type, initialIndex = 0, resetFilter = true) {
  currentMemcardType = type;
  const isProjects = type === 'projects';
  const t = UI_TEXT[currentLang];

  if (!isProjects) {
    if (resetFilter) {
      activeSkillCategory = 'all';
      filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.cat === 'all'));
    }
    filterContainer.classList.remove('hidden');
  } else {
    filterContainer.classList.add('hidden');
  }

  document.getElementById('mc-slot-badge').textContent = isProjects ? t.sec1Badge : t.sec2Badge;
  document.getElementById('mc-screen-title').textContent = isProjects ? t.sec1Title : t.sec2Title;

  renderCardsGrid(type, initialIndex);
  switchScreen('memcard', isProjects ? t.projectsExplorerTitle : t.skillsExplorerTitle);
}

// Iconos vectoriales SVG reales para cada tecnología y proyecto
const CARD_ICONS = {
  'nexus-social': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  'interactive-portfolio': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  'lang-python': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c-4 0-4 2-4 4v2h5v1H6.5C4 9 3 10.5 3 13.5S4 18 6.5 18H8v-2.5c0-2 1.5-3.5 3.5-3.5h4c1.4 0 2.5-1.1 2.5-2.5V6c0-2-1-4-6-4z"/><path d="M12 22c4 0 4-2 4-4v-2h-5v-1h6.5c2.5 0 3.5-1.5 3.5-4.5S20 6 17.5 6H16v2.5c0 2-1.5 3.5-3.5 3.5h-4C7.1 12 6 13.1 6 14.5V18c0 2 1 4 6 4z"/><circle cx="10" cy="5.5" r="0.9" fill="currentColor"/><circle cx="14" cy="18.5" r="0.9" fill="currentColor"/></svg>`,
  'fw-flask': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v5.2L4.6 17.5A2 2 0 0 0 6.3 20.5h11.4a2 2 0 0 0 1.7-3L14 8.2V3"/><path d="M7.5 14.5h9"/></svg>`,
  'lang-java': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><path d="M7 2c0 2 2 2 2 4"/><path d="M12 2c0 2 2 2 2 4"/><line x1="3" y1="21" x2="17" y2="21"/></svg>`,
  'fw-springboot': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7 12 2"/><path d="M12 8v4"/><path d="M8.8 10a4.5 4.5 0 1 0 6.4 0"/></svg>`,
  'fw-nextjs': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(90 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(150 12 12)"/></svg>`,
  'fw-tailwind': `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z"/></svg>`,
  'lang-js': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 10v6a2 2 0 0 1-3.5 1.2"/><path d="M17.5 11.2c-.4-.7-1.1-1.2-2-1.2-1.2 0-2 .7-2 1.6 0 2.2 4 1.4 4 3.8 0 1-.9 1.8-2.2 1.8-1 0-1.9-.5-2.3-1.3"/></svg>`,
  'ui-html-css-tailwind': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
  'db-mysql': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M20 12c0 1.66-3.58 3-8 3s-8-1.34-8-3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/></svg>`,
  'hw-maintenance': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  'ai-workflows': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/><circle cx="19" cy="5" r="1.2" fill="currentColor"/><circle cx="5" cy="19" r="1" fill="currentColor"/></svg>`,
  'tools-git': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`,
};

function getCardIcon(id, fallbackCode) {
  return CARD_ICONS[id] || fallbackCode;
}

function renderCardsGrid(type, initialIndex = 0) {
  const isProjects = type === 'projects';
  const t = UI_TEXT[currentLang];
  const rawItems = isProjects ? PORTFOLIO_DATA.projects : PORTFOLIO_DATA.skills;
  const items =
    !isProjects && activeSkillCategory !== 'all'
      ? rawItems.filter((item) => item.area === activeSkillCategory)
      : rawItems;

  document.getElementById('mc-free-kb').textContent = isProjects
    ? `${items.length} ${t.projectsCountSuffix}`
    : `${items.length} ${t.skillsCountSuffix}`;

  const grid = document.getElementById('save-blocks-grid');
  grid.innerHTML = '';

  const safeIdx = Math.min(initialIndex, Math.max(0, items.length - 1));
  currentSelectedCardIdx = safeIdx;

  items.forEach((item, idx) => {
    const loc = item[currentLang];
    const block = document.createElement('div');
    block.className = `save-block ${idx === safeIdx ? 'selected' : ''}`;
    block.style.animation = `cardCascade 0.32s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.045}s both`;
    block.innerHTML = `
      <div class="block-cube" style="background: ${item.color}">${getCardIcon(item.id, item.code)}</div>
      <div class="block-info">
        <span class="block-cat-pill">${loc.areaLabel}</span>
        <h5>${loc.title}</h5>
        <span>${loc.subtitle}</span>
      </div>
    `;
    block.addEventListener('mouseenter', () => {
      document.querySelectorAll('.save-block').forEach((b) => b.classList.remove('selected'));
      block.classList.add('selected');
      currentSelectedCardIdx = idx;
      sfx.playMove();
      renderInspector(item);
    });
    block.addEventListener('click', () => {
      currentSelectedCardIdx = idx;
      sfx.playSelect();
      renderInspector(item);
    });
    grid.appendChild(block);
  });

  if (items[safeIdx]) {
    renderInspector(items[safeIdx]);
  }
}

function renderInspector(item) {
  const loc = item[currentLang];
  const emblem = document.getElementById('inspector-3d-badge');
  emblem.innerHTML = getCardIcon(item.id, item.code);
  emblem.style.background = item.color;

  document.getElementById('inspector-kb').textContent = loc.category;
  document.getElementById('inspector-title').textContent = loc.title;
  document.getElementById('inspector-subtitle').textContent = loc.subtitle;
  document.getElementById('inspector-desc').textContent = loc.desc;

  // Barra de nivel segmentada estilo bloques de memoria (5 segmentos)
  const barsContainer = document.getElementById('inspector-level-bars');
  const lvl = item.level || 5;
  barsContainer.innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="lvl-seg ${i < lvl ? 'filled' : ''}"></span>`
  ).join('');
  document.getElementById('inspector-level-text').textContent = loc.levelText || '';

  const tagsEl = document.getElementById('inspector-tags');
  tagsEl.innerHTML = loc.tags.map((tag) => `<span class="ps2-tag">${tag}</span>`).join('');

  const actionsEl = document.getElementById('inspector-actions');
  actionsEl.innerHTML = loc.links
    .map((l) =>
      l.action === 'open-er'
        ? `<button type="button" class="ps2-action-btn" data-special-action="open-er">${l.label}</button>`
        : `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="ps2-action-btn">${l.label}</a>`
    )
    .join('');

  actionsEl.querySelector('[data-special-action="open-er"]')?.addEventListener('click', () => {
    sfx.playSelect();
    document.getElementById('lightbox-title').textContent =
      currentLang === 'es'
        ? 'DIAGRAMA ENTIDAD-RELACIÓN · NEXUS SOCIAL (MYSQL)'
        : 'ENTITY-RELATIONSHIP DIAGRAM · NEXUS SOCIAL (MYSQL)';
    document.getElementById('btn-close-lightbox').textContent =
      currentLang === 'es' ? '✕ CERRAR' : '✕ CLOSE';
    document.getElementById('img-lightbox').classList.remove('hidden');
  });
}

document.getElementById('btn-close-lightbox')?.addEventListener('click', () => {
  sfx.playBack();
  document.getElementById('img-lightbox').classList.add('hidden');
});
document.getElementById('img-lightbox')?.addEventListener('click', (e) => {
  if (e.target.id === 'img-lightbox') {
    sfx.playBack();
    document.getElementById('img-lightbox').classList.add('hidden');
  }
});

// Secciones: Sobre Mí y Contacto (Bilingües)
function openSystemModal(mode) {
  currentModalMode = mode;
  const container = document.getElementById('sys-panel-content');
  const t = UI_TEXT[currentLang];

  if (mode === 'profile') {
    breadcrumbTitle.textContent = t.aboutTitle;
    if (currentLang === 'es') {
      container.innerHTML = `
        <h3>DAVID DUQUE VÉLEZ (@sudo-david)</h3>
        <p style="color: var(--ps2-muted); font-size: 0.9rem;">
          Desarrollador de Software, Hardware, Backend y Frontend · Medellín, Colombia
        </p>

        <!-- Apartado de descarga de Hoja de Vida (CV) -->
        <div class="cv-banner-card">
          <div class="cv-banner-info">
            <h4>Hoja de Vida (CV — David Duque Vélez)</h4>
            <p>Documento PDF · Educación, proyectos académicos, stack e idiomas</p>
          </div>
          <div class="cv-banner-actions">
            <a href="CV_David_Duque_Velez.pdf" download="CV_David_Duque_Velez.pdf" class="ps2-action-btn" id="modal-dl-cv">Descargar CV (PDF)</a>
          </div>
        </div>

        <div class="sys-grid">
          <div class="sys-box">
            <h4>// OBJETIVO PROFESIONAL</h4>
            <p>
              Estudiante de Ingeniería Informática y Técnico en Programación de Sistemas con experiencia en desarrollo
              web full-stack y mantenimiento de hardware. Apasionado por construir soluciones digitales modernas y aportar
              valor real en equipos de ingeniería.
            </p>
          </div>
          <div class="sys-box">
            <h4>// EDUCACIÓN (POLITÉCNICO JIC)</h4>
            <p>
              • <strong>Técnico Profesional en Programación de Sistemas</strong> — Politécnico Colombiano Jaime Isaza Cadavid (2024 – 2026, en curso)<br/>
              • <strong>Ingeniería Informática</strong> — Politécnico Colombiano Jaime Isaza Cadavid (2020 – 2024)<br/>
              • <strong>Idiomas:</strong> Español (Nativo) · Inglés (Intermedio)
            </p>
          </div>
          <div class="sys-box">
            <h4>// ÁREAS Y TECNOLOGÍAS</h4>
            <p>
              • <strong>Hardware:</strong> Mantenimiento de CPUs, Portátiles y Mini PCs (HP, Lenovo, Dell)<br/>
              • <strong>Backend & BD:</strong> Python, Flask, Spring Boot, Java, MySQL<br/>
              • <strong>Frontend:</strong> React, Next.js, Tailwind CSS, JavaScript, HTML/CSS<br/>
              • <strong>IA & SO:</strong> Gemini, Claude, ChatGPT, Grok · Linux & Windows
            </p>
          </div>
          <div class="sys-box">
            <h4>// EXPLORAR PORTAFOLIO</h4>
            <p style="margin-bottom: 0.65rem;">Inspecciona mis proyectos y competencias técnicas:</p>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button class="ps2-action-btn" id="modal-go-mc">✕ Ver Proyectos</button>
              <button class="ps2-action-btn" id="modal-go-skills">✕ Ver Habilidades e IA</button>
            </div>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <h3>DAVID DUQUE VÉLEZ (@sudo-david)</h3>
        <p style="color: var(--ps2-muted); font-size: 0.9rem;">
          Software, Hardware, Backend & Frontend Developer · Medellín, Colombia
        </p>

        <!-- Featured Resume (CV) Download Banner -->
        <div class="cv-banner-card">
          <div class="cv-banner-info">
            <h4>Resume / CV (David Duque Vélez)</h4>
            <p>PDF Document · Education, academic projects, tech stack & languages</p>
          </div>
          <div class="cv-banner-actions">
            <a href="CV_David_Duque_Velez.pdf" download="CV_David_Duque_Velez.pdf" class="ps2-action-btn" id="modal-dl-cv">Download CV (PDF)</a>
          </div>
        </div>

        <div class="sys-grid">
          <div class="sys-box">
            <h4>// PROFESSIONAL OBJECTIVE</h4>
            <p>
              Computer Engineering student and Systems Programming Technician experienced in full-stack web
              development and hardware maintenance. Passionate about building modern digital solutions and contributing
              to real-world engineering teams.
            </p>
          </div>
          <div class="sys-box">
            <h4>// EDUCATION (POLITÉCNICO JIC)</h4>
            <p>
              • <strong>Professional Technician in Information Systems Programming</strong> — Politécnico Colombiano Jaime Isaza Cadavid (2024 – 2026, ongoing)<br/>
              • <strong>Computer Engineering</strong> — Politécnico Colombiano Jaime Isaza Cadavid (2020 – 2024)<br/>
              • <strong>Languages:</strong> Spanish (Native) · English (Intermediate)
            </p>
          </div>
          <div class="sys-box">
            <h4>// AREAS & TECH STACK</h4>
            <p>
              • <strong>Hardware:</strong> Desktop CPUs, Laptops & Mini PCs maintenance (HP, Lenovo, Dell)<br/>
              • <strong>Backend & DB:</strong> Python, Flask, Spring Boot, Java, MySQL<br/>
              • <strong>Frontend:</strong> React, Next.js, Tailwind CSS, JavaScript, HTML/CSS<br/>
              • <strong>AI & OS:</strong> Gemini, Claude, ChatGPT, Grok · Linux & Windows
            </p>
          </div>
          <div class="sys-box">
            <h4>// EXPLORE PORTFOLIO</h4>
            <p style="margin-bottom: 0.65rem;">Inspect my projects and technical competencies:</p>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button class="ps2-action-btn" id="modal-go-mc">✕ View Projects</button>
              <button class="ps2-action-btn" id="modal-go-skills">✕ View Skills & AI</button>
            </div>
          </div>
        </div>
      `;
    }
    document.getElementById('modal-dl-cv')?.addEventListener('click', () => {
      sfx.playSelect();
      showToast(UI_TEXT[currentLang].cvDownloading);
    });
    document.getElementById('modal-go-mc').addEventListener('click', () => {
      sfx.playSelect();
      openMemoryCard('projects', 0, true);
    });
    document.getElementById('modal-go-skills').addEventListener('click', () => {
      sfx.playSelect();
      openMemoryCard('skills', 0, true);
    });
  } else {
    breadcrumbTitle.textContent = t.contactTitle;
    if (currentLang === 'es') {
      container.innerHTML = `
        <h3>CONTACTO DIRECTO Y REDES</h3>
        <p style="color: var(--ps2-muted); font-size: 0.88rem;">
          Desarrollador de Software, Hardware, Backend y Frontend · Medellín, Colombia
        </p>
        <div class="contact-layout">
          <div class="contact-cards-col">
            <div class="sys-box">
              <h4>// LINKEDIN PROFESIONAL</h4>
              <p style="margin-bottom: 0.45rem;"><a href="https://www.linkedin.com/in/david-duque-v%C3%A9lez-95476641a/" target="_blank" rel="noopener">linkedin.com/in/david-duque-vélez ↗</a></p>
              <a href="https://www.linkedin.com/in/david-duque-v%C3%A9lez-95476641a/" target="_blank" rel="noopener" class="ps2-action-btn">✕ Abrir LinkedIn</a>
            </div>
            <div class="sys-box">
              <h4>// CORREO PERSONAL & GITHUB</h4>
              <p style="margin-bottom: 0.45rem;">david11duquev@gmail.com<br/><a href="https://github.com/sudo-david" target="_blank" rel="noopener">github.com/sudo-david ↗</a></p>
              <button class="ps2-action-btn" id="modal-copy-email">Copiar correo</button>
            </div>
          </div>

          <div class="contact-form-box">
            <h4>// ESCRIBIR MENSAJE DIRECTO</h4>
            <input type="text" id="cf-name" class="ps2-input" placeholder="Tu nombre o empresa" />
            <input type="text" id="cf-email" class="ps2-input" placeholder="Tu correo o teléfono de contacto (opcional)" />
            <textarea id="cf-msg" class="ps2-textarea" placeholder="Escribe aquí tu mensaje o propuesta para David..."></textarea>
            <span class="send-channel-label">ABRIR Y ENVIAR EN NUEVA PESTAÑA:</span>
            <div class="send-channel-grid">
              <button type="button" class="channel-btn gmail" data-channel="gmail">Gmail</button>
              <button type="button" class="channel-btn outlook" data-channel="outlook">Outlook</button>
              <button type="button" class="channel-btn whatsapp" data-channel="whatsapp">WhatsApp</button>
            </div>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <h3>DIRECT CONTACT & LINKS</h3>
        <p style="color: var(--ps2-muted); font-size: 0.88rem;">
          Software, Hardware, Backend & Frontend Developer · Medellín, Colombia
        </p>
        <div class="contact-layout">
          <div class="contact-cards-col">
            <div class="sys-box">
              <h4>// LINKEDIN PROFILE</h4>
              <p style="margin-bottom: 0.45rem;"><a href="https://www.linkedin.com/in/david-duque-v%C3%A9lez-95476641a/" target="_blank" rel="noopener">linkedin.com/in/david-duque-vélez ↗</a></p>
              <a href="https://www.linkedin.com/in/david-duque-v%C3%A9lez-95476641a/" target="_blank" rel="noopener" class="ps2-action-btn">✕ Open LinkedIn</a>
            </div>
            <div class="sys-box">
              <h4>// PERSONAL EMAIL & GITHUB</h4>
              <p style="margin-bottom: 0.45rem;">david11duquev@gmail.com<br/><a href="https://github.com/sudo-david" target="_blank" rel="noopener">github.com/sudo-david ↗</a></p>
              <button class="ps2-action-btn" id="modal-copy-email">Copy email</button>
            </div>
          </div>

          <div class="contact-form-box">
            <h4>// WRITE DIRECT MESSAGE</h4>
            <input type="text" id="cf-name" class="ps2-input" placeholder="Your name or company" />
            <input type="text" id="cf-email" class="ps2-input" placeholder="Your email or phone number (optional)" />
            <textarea id="cf-msg" class="ps2-textarea" placeholder="Write your message or opportunity for David..."></textarea>
            <span class="send-channel-label">OPEN & SEND IN NEW TAB:</span>
            <div class="send-channel-grid">
              <button type="button" class="channel-btn gmail" data-channel="gmail">Gmail</button>
              <button type="button" class="channel-btn outlook" data-channel="outlook">Outlook</button>
              <button type="button" class="channel-btn whatsapp" data-channel="whatsapp">WhatsApp</button>
            </div>
          </div>
        </div>
      `;
    }
    document.getElementById('modal-copy-email').addEventListener('click', copyMyEmail);

    container.querySelectorAll('[data-channel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const channel = btn.dataset.channel;
        const nameEl = document.getElementById('cf-name');
        const emailEl = document.getElementById('cf-email');
        const msgEl = document.getElementById('cf-msg');

        const name = nameEl.value.trim();
        const contactInfo = emailEl.value.trim();
        const msg = msgEl.value.trim();

        if (!name) {
          sfx.playBack();
          nameEl.focus();
          showToast(
            currentLang === 'es'
              ? 'Por favor escribe tu nombre o empresa'
              : 'Please enter your name or company'
          );
          return;
        }
        if (!msg) {
          sfx.playBack();
          msgEl.focus();
          showToast(
            currentLang === 'es'
              ? 'Por favor escribe tu mensaje antes de enviar'
              : 'Please write your message before sending'
          );
          return;
        }

        sfx.playSelect();

        const subjectText =
          currentLang === 'es'
            ? `Contacto Portafolio — ${name}`
            : `Portfolio Contact — ${name}`;

        const fullBody =
          currentLang === 'es'
            ? `Hola David, soy ${name}${contactInfo ? ` (${contactInfo})` : ''}.\n\n${msg}`
            : `Hi David, I'm ${name}${contactInfo ? ` (${contactInfo})` : ''}.\n\n${msg}`;

        let targetUrl = '';
        if (channel === 'gmail') {
          targetUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=david11duquev@gmail.com&su=${encodeURIComponent(
            subjectText
          )}&body=${encodeURIComponent(fullBody)}`;
          showToast(
            currentLang === 'es'
              ? 'Abriendo Gmail en una nueva pestaña...'
              : 'Opening Gmail in a new tab...'
          );
        } else if (channel === 'outlook') {
          targetUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=david11duquev@gmail.com&subject=${encodeURIComponent(
            subjectText
          )}&body=${encodeURIComponent(fullBody)}`;
          showToast(
            currentLang === 'es'
              ? 'Abriendo Outlook Web en una nueva pestaña...'
              : 'Opening Outlook Web in a new tab...'
          );
        } else if (channel === 'whatsapp') {
          targetUrl = `https://wa.me/573012718730?text=${encodeURIComponent(fullBody)}`;
          showToast(
            currentLang === 'es'
              ? 'Abriendo WhatsApp en una nueva pestaña...'
              : 'Opening WhatsApp in a new tab...'
          );
        }

        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      });
    });
  }
  switchScreen('modal', breadcrumbTitle.textContent);
}

// Ajustes Visuales
const themes = [
  { es: 'Azul Profundo (Clásico)', en: 'Deep Blue (Classic)', class: '', hue: 205 },
  { es: 'Esmeralda Digital', en: 'Digital Emerald', class: 'theme-emerald', hue: 155 },
  { es: 'Ámbar Dorado', en: 'Golden Amber', class: 'theme-amber', hue: 38 },
];
let currentThemeIdx = 0;

const speeds = [
  { es: 'Normal', en: 'Normal', mult: 1 },
  { es: 'Rápida', en: 'Fast', mult: 2.1 },
  { es: 'Suave / Lenta', en: 'Smooth / Slow', mult: 0.45 },
];
let currentSpeedIdx = 0;

document.querySelectorAll('.config-row').forEach((row) => {
  row.addEventListener('click', () => {
    const type = row.dataset.config;
    const t = UI_TEXT[currentLang];
    if (type === 'lang') {
      toggleLanguage();
    } else if (type === 'crt') {
      toggleCRT();
    } else if (type === 'audio') {
      toggleAudio();
    } else if (type === 'theme') {
      sfx.playSelect();
      currentThemeIdx = (currentThemeIdx + 1) % themes.length;
      document.body.classList.remove('theme-emerald', 'theme-amber');
      if (themes[currentThemeIdx].class) {
        document.body.classList.add(themes[currentThemeIdx].class);
      }
      themeHue = themes[currentThemeIdx].hue;
      document.getElementById('cfg-theme-val').textContent = themes[currentThemeIdx][currentLang];
    } else if (type === 'speed') {
      sfx.playSelect();
      currentSpeedIdx = (currentSpeedIdx + 1) % speeds.length;
      orbSpeedMultiplier = speeds[currentSpeedIdx].mult;
      document.getElementById('cfg-speed-val').textContent = speeds[currentSpeedIdx][currentLang];
    } else if (type === 'aspect') {
      sfx.playSelect();
      document.body.classList.toggle('aspect-4-3');
      const is43 = document.body.classList.contains('aspect-4-3');
      document.getElementById('cfg-aspect-val').textContent = is43
        ? t.cfgValAspect43
        : t.cfgValAspect169;
    }
  });
});

// Botones inferiores y navegación
function goBack() {
  sfx.playBack();
  const t = UI_TEXT[currentLang];
  if (currentScreen === 'memcard') {
    switchScreen('browser', t.browserTitle);
  } else if (currentScreen !== 'main') {
    switchScreen('main', t.mainMenuTitle);
  }
}

document.getElementById('footer-back').addEventListener('click', goBack);
document.getElementById('footer-home').addEventListener('click', () => {
  sfx.playBack();
  switchScreen('main', UI_TEXT[currentLang].mainMenuTitle);
});
document.getElementById('footer-options').addEventListener('click', () => {
  sfx.playSelect();
  switchScreen('config', UI_TEXT[currentLang].configTitle);
});
document.getElementById('footer-enter').addEventListener('click', () => {
  if (currentScreen === 'main') {
    executeMainMenuAction(mainMenuItems[mainMenuIndex].dataset.action);
  } else if (currentScreen === 'browser') {
    openSelectedSlot(slotCards[browserSlotIndex].dataset.slot);
  }
});

window.addEventListener('keydown', (e) => {
  const activeTag = document.activeElement?.tagName;
  if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
    if (e.key === 'Escape') document.activeElement.blur();
    return;
  }

  const boot = document.getElementById('boot-screen');
  if (!boot.classList.contains('fade-out')) {
    if (e.key === 'Enter' || e.key === ' ' || e.key.toLowerCase() === 'x') {
      document.getElementById('btn-start-bios').click();
    }
    return;
  }

  if (e.key === 'Escape' || e.key === 'Backspace' || e.key.toLowerCase() === 'o') {
    goBack();
    return;
  }

  if (currentScreen === 'main') {
    if (e.key === 'ArrowDown') updateMainMenuSelection(mainMenuIndex + 1);
    else if (e.key === 'ArrowUp') updateMainMenuSelection(mainMenuIndex - 1);
    else if (e.key === 'Enter' || e.key.toLowerCase() === 'x') {
      executeMainMenuAction(mainMenuItems[mainMenuIndex].dataset.action);
    }
  } else if (currentScreen === 'browser') {
    if (e.key === 'ArrowRight') updateSlotSelection(browserSlotIndex + 1);
    else if (e.key === 'ArrowLeft') updateSlotSelection(browserSlotIndex - 1);
    else if (e.key === 'Enter' || e.key.toLowerCase() === 'x') {
      openSelectedSlot(slotCards[browserSlotIndex].dataset.slot);
    }
  }
});
