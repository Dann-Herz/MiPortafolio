// Datos del perfil profesional de Daniel Hernández
export const PROFILE = {
    name: "Daniel Hernández",
    title: "Software Developer",
    subtitle: "Software Developer & Automation Specialist",
    location: "Guadalajara, Jalisco, México",
    phone: "(+52) 3316952215",
    email: "contact@dann-herz.lat",
    site: "https://localhost:4000"
}

export const EXPERIENCE = [
    {
        id: "exp1",
        company: "Control Hub",
        location: "Zapopan, Jal. México",
        role: "QA Engineer",
        period: "February 2022 - April 2024",
        achievements: [
            "Created automated testing programs for main app flows, saving hours of manual work",
            "Led security initiative: developed scripts to automatically attack company software in secure environments, identifying and reporting vulnerabilities",
            "Improved team organization by enhancing ToDo table for better Agile methodology implementation",
            "Provided training sessions to team members"
        ]
    },
    {
        id: "exp2",
        company: "Bionova Laboratorios",
        location: "Guadalajara, Jal. México",
        role: "Operations Process Control Coordinator",
        period: "October 2019 - August 2021",
        achievements: [
            "Enhanced monthly reporting flow: created Excel-based system reducing 1 week of manual analysis to 1 hour",
            "Automated team performance dashboard, improving productivity by nearly 200%",
            "Conducted one-on-one training sessions on Office technologies for various company members"
        ]
    }
]

export const PROJECTS = [
    {
        id: 'p1',
        title: 'Quest System',
        description: 'Gamified productivity PWA with Android support. Features XP/level progression, 6 performance pillars (Economic, Physical, Mental, Spiritual, Goals, Happiness), daily missions, and Three.js cyberpunk interface. Built with Vite and Capacitor.',
        color: '#0a1a2a',
        technologies: ['JavaScript', 'Three.js', 'Vite', 'Capacitor', 'PWA'],
        year: '2026',
        repo: 'github.com/Dann-Herz/Quest-System',
        features: ['XP & Levels', 'RPG Stats (HP/MP)', 'Rankings (S-E)', 'Daily Missions', '6 Pillars System', 'Android APK']
    },
    {
        id: 'p2',
        title: 'AI-Powered Automation Suite',
        description: 'Automated testing and security analysis tools built with Python and JavaScript. Features intelligent vulnerability detection and comprehensive reporting systems.',
        color: '#0a0a1a',
        technologies: ['Python', 'JavaScript', 'AI/ML'],
        year: '2023'
    },
    {
        id: 'p3',
        title: 'Production Analytics Dashboard',
        description: 'Real-time performance monitoring system for manufacturing operations. Reduced manual reporting time by 95% through intelligent data processing.',
        color: '#1a0a0a',
        technologies: ['Excel VBA', 'Data Analytics', 'Automation'],
        year: '2021'
    },
    {
        id: 'p4',
        title: '3D Code Gallery',
        description: 'Immersive WebGL portfolio experience built with React Three Fiber. Features interactive navigation and dynamic content presentation.',
        color: '#0a1a0a',
        technologies: ['React', 'Three.js', 'WebGL'],
        year: '2026'
    },
    {
        id: 'p6',
        title: 'Publisher',
        description: 'Command center for a massive sales and publishing ecosystem. Acts as a control tower for managing sales, automating Mercado Libre publications, and orchestrating industrial image processing. Built with SolidStart for high performance.',
        color: '#1a0a2a',
        technologies: ['SolidStart', 'Mercado Libre API', 'Gemini AI', 'Node.js', 'Puppeteer'],
        year: '2024 - 2025',
        repo: 'github.com/Dann-Herz/Publisher-Control-Center',
        features: ['ML Mass Publisher', 'Sales Sync Engine', 'AI Copyright Shield (Gemini)', 'Internal Scraper Implementations', 'Multi-user Admin Panel']
    }
]

// GIMP Automation Suite - Colección completa de plugins y scripts
export const GIMP_SUITE = {
    id: 'gimp_suite',
    title: 'GIMP Automation Suite',
    description: 'Comprehensive collection of Python 3 plugins for GIMP 3.0 automation. Built with gi.repository and persistent JSON configurations. Designed for masive product preview (mockup) generation and industrial production workflows.',
    color: '#0a0a0a',
    technologies: ['Python 3', 'GIMP 3.0 API', 'GI Repository', 'JSON'],
    year: '2024',
    category: 'automation',
    plugins: [
        {
            id: 'create_all',
            name: 'Create All The Files',
            file: 'create_all_the_files.py',
            type: 'plugin',
            description: 'The main publishing engine. Automates massive mockup creation by applying scaling, rotation, blending (multiply, etc.), and displacement maps to design files across multiple templates.',
            features: ['Massive automation', 'Displacement maps', 'Blend modes', 'Auto-scaling']
        },
        {
            id: 'template_editor',
            name: 'Template Editor',
            file: 'TemplateEditor.py',
            type: 'plugin',
            description: 'Visual configuration tool. Provides a GUI within GIMP to define print areas (containers), product colors, materials, prices, and descriptions. Persists data as JSON.',
            features: ['Visual UI', 'JSON Persistence', 'Massive config', 'Industrial metadata']
        },
        {
            id: 'bg_remover',
            name: 'Background Remover',
            file: 'BackgroundRemover.py',
            type: 'plugin',
            description: 'Advanced image cleaning tool. Features interactive and batch-based background removal using contiguous/global color algorithms and stroke addition (white/black).',
            features: ['Interactive removal', 'Batch processing', 'Auto-stroke', 'File management']
        },
        {
            id: 'bulk_printing',
            name: 'Bulk For Printing',
            file: 'BulkForPrinting.py',
            type: 'plugin',
            description: 'Production line connector. Connects to web APIs to fetch sale orders, downloads designs, and organizes them automatically in print-ready TIFF sheets (sábanas).',
            features: ['Cloud sync', 'Print optimization', 'TIFF generation', 'Order processing']
        },
        {
            id: 'proportional_crop',
            name: 'Recortador Proporcional',
            file: 'RecortadorProporcionalLotes.py',
            type: 'plugin',
            description: 'Standardizes size and framing for hundreds of images based on a sample area. Includes horizontal mirroring and basic BG cleaning.',
            features: ['Proportional clipping', 'Massive batch', 'Image flipping', 'Preparation tool']
        },
        {
            id: 'aura_negra',
            name: 'Aura Negra Lote',
            file: 'AuraNegraLote.py',
            type: 'plugin',
            description: 'Visual effect tool. Automatically adds expanded color borders (aura) to transparent PNG images to enhance contrast on specific backgrounds.',
            features: ['Batch effects', 'PNG optimization', 'Custom aura radius', 'Transparency processing']
        },
        {
            id: 'whiten_color',
            name: 'Whiten Color Plugin',
            file: 'WhitenColorPlugin.py',
            type: 'plugin',
            description: 'Specific color adjustment tool. Automates the process of whitening selected colors/grays to achieve pure white in designs across entire folders.',
            features: ['Color targeting', 'Batch cleaning', 'Industrial design cleanup']
        },
        {
            id: 'magic_wand',
            name: 'Varita Mágica Automática',
            file: 'VaritaMagiaAutomatica.py',
            type: 'plugin',
            description: 'Simplified catalog cleaning. Applies color selection algorithms with feathering for manual-free background cleaning of solid colors.',
            features: ['Automatic selection', 'Feathered edges', 'Massive cleanup', 'No intervention']
        }
    ]
}

export const SKILLS = {
    languages: ["JavaScript", "TypeScript", "Golang", "Python", "Scheme"],
    frameworks: ["React", "Svelte", "SolidJS"],
    specialties: [
        "Software testing and security analysis",
        "Code review and architecture design",
        "Adaptability to any software language and methodology",
        "Automated testing and security analysis"
    ]
}

export const EDUCATION = {
    degree: "Tecnólogo Químico Industrial",
    institution: "CETI",
    period: "2013 - 2017",
    field: "Industrial Chemistry"
}

export const ACHIEVEMENTS = [
    "40+ software development courses with verified diplomas",
    "2nd Place - National Level in Science and Technology",
    "2nd Place - International Competition in Science and Technology"
]

// Logistics & IA Automation Suite - Scripts variados de organización y logística
export const VARIADOS_SUITE = {
    id: 'variados_suite',
    title: 'Logistics & IA Automation Suite',
    description: 'Advanced toolset for file logistics, massive scraping, and AI-driven content organization using Gemini Vision and Puppeteer.',
    color: '#1a1a1a',
    technologies: ['Node.js', 'Python', 'Puppeteer', 'Gemini AI', 'Bash'],
    year: '2025',
    category: 'logistics',
    plugins: [
        {
            id: 'concentrar_png',
            name: 'Concentrar PNGs',
            file: 'concentrar_imagenes.sh',
            type: 'script',
            description: 'Massive extraction engine. Recursively decompresses ZIPs and consolidates all PNG images into a single production folder.',
            features: ['Recursive extraction', 'ZIP processing', 'File consolidation']
        },
        {
            id: 'recortar_contenido',
            name: 'Recortar Contenido Pro',
            file: 'RecortarContenido.py',
            type: 'script',
            description: 'Industrial image preparation. Auto-crops transparent borders and scales massive images to 3000px for performance optimization.',
            features: ['Auto-crop', 'Massive scaling', 'Performance optimization']
        },
        {
            id: 'renombrar_ia',
            name: 'Renombrar IA (Gemini)',
            file: 'renombrar_ia.js',
            type: 'AI Tool',
            description: 'Computer Vision classification. Uses Gemini to analyze images, identify Copyrighted content (Disney, etc.), and assign descriptive names.',
            features: ['Vision AI', 'Copyright detection', 'Auto-naming']
        },
        {
            id: 'organizar_ia',
            name: 'Organizador Master IA',
            file: 'organizar_ia.js',
            type: 'AI Tool',
            description: 'Advanced file logistics. Automatically categorizes photos into folders (Family, Work, etc.) and deletes unwanted or low-quality content.',
            features: ['Smart sorting', 'Content filtering', 'Quality control']
        },
        {
            id: 'scraper_yazbek',
            name: 'Yazbek Product Scraper',
            file: 'download_images_puppeteer_yazbek.js',
            type: 'Scraper',
            description: 'Specialized Puppeteer downloader. Crawls Yazbek URLs to harvest all color variants and product photos automatically.',
            features: ['Puppeteer automation', 'Color variants', 'Industrial-scale download']
        },
        {
            id: 'pinterest_scraper',
            name: 'Pinterest Board Downloader',
            file: 'pinterest_downloader.js',
            type: 'Scraper',
            description: 'Massive board extraction. Downloads entire Pinterest boards using pin titles for semantic file naming.',
            features: ['Board scraping', 'Semantic naming', 'Bulk download']
        },
        {
            id: 'tendencias_mexico',
            name: 'Trends Mexico Tracker',
            file: 'tendencias.py',
            type: 'script',
            description: 'Real-time market analysis. Generates reports on the most searched terms in Google Mexico for trend-driven design.',
            features: ['Google Trends API', 'Market analysis', 'Daily reports']
        }
    ]
}

export const DIPLOMAS_DATA = [
    { name: "Animaciones CSS Práctico", year: "2021", file: "diploma-animaciones-css-practico.pdf", image: "/assets/diplomas/diploma-animaciones-css-practico-1.jpg" },
    { name: "Animaciones CSS", year: "2021", file: "diploma-animaciones-css.pdf", image: "/assets/diplomas/diploma-animaciones-css-1.jpg" },
    { name: "Arquitectura Software", year: "2020", file: "diploma-arquitectura-software.pdf", image: "/assets/diplomas/diploma-arquitectura-software-1.jpg" },
    { name: "Asincronismo JS", year: "2021", file: "diploma-asincronismo-js.pdf", image: "/assets/diplomas/diploma-asincronismo-js-1.jpg" },
    { name: "Básico Javascript", year: "2021", file: "diploma-basico-javascript.pdf", image: "/assets/diplomas/diploma-basico-javascript-1.jpg" },
    { name: "Ciberseguridad Empresas", year: "2021", file: "diploma-ciberseguridad-empresas.pdf", image: "/assets/diplomas/diploma-ciberseguridad-empresas-1.jpg" },
    { name: "Complejidad JS", year: "2021", file: "diploma-complejidad-js.pdf", image: "/assets/diplomas/diploma-complejidad-js-1.jpg" },
    { name: "Creación de Empresas", year: "2021", file: "diploma-creacion-de-empresas.pdf", image: "/assets/diplomas/diploma-creacion-de-empresas-1.jpg" },
    { name: "CSS Grid Layout (Mislabeled 2017)", year: "2020", file: "diploma-css-grid-layout-2017.pdf", image: "/assets/diplomas/diploma-css-grid-layout-2017-1.jpg" },
    { name: "Cypress UI", year: "2021", file: "diploma-cypress-ui.pdf", image: "/assets/diplomas/diploma-cypress-ui-1.jpg" },
    { name: "Docker", year: "2020", file: "diploma-docker.pdf", image: "/assets/diplomas/diploma-docker-1.jpg" },
    { name: "ECMAScript 6", year: "2020", file: "diploma-ecmascript-6.pdf", image: "/assets/diplomas/diploma-ecmascript-6-1.jpg" },
    { name: "Emociones Productividad", year: "2021", file: "diploma-emociones-productividad.pdf", image: "/assets/diplomas/diploma-emociones-productividad-1.jpg" },
    { name: "Expresiones Regulares", year: "2021", file: "diploma-expresiones-regulares.pdf", image: "/assets/diplomas/diploma-expresiones-regulares-1.jpg" },
    { name: "Frameworks Javascript", year: "2021", file: "diploma-frameworks-javascript.pdf", image: "/assets/diplomas/diploma-frameworks-javascript-1.jpg" },
    { name: "Frontend Dev (Mislabeled 2019)", year: "2020", file: "diploma-frontend-developer-2019.pdf", image: "/assets/diplomas/diploma-frontend-developer-2019-1.jpg" },
    { name: "Frontend Developer Práctico", year: "2021", file: "diploma-frontend-developer-practico.pdf", image: "/assets/diplomas/diploma-frontend-developer-practico-1.jpg" },
    { name: "Frontend Developer", year: "2021", file: "diploma-frontend-developer.pdf", image: "/assets/diplomas/diploma-frontend-developer-1.jpg" },
    { name: "Fundamentos JS (Mislabeled 2018)", year: "2020", file: "diploma-fundamentos-javascript-2018.pdf", image: "/assets/diplomas/diploma-fundamentos-javascript-2018-1.jpg" },
    { name: "Gestión Tiempo", year: "2021", file: "diploma-gestion-tiempo.pdf", image: "/assets/diplomas/diploma-gestion-tiempo-1.jpg" },
    { name: "Git & GitHub", year: "2020", file: "diploma-git-github.pdf", image: "/assets/diplomas/diploma-git-github-1.jpg" },
    { name: "HTML & CSS", year: "2019", file: "diploma-html-css.pdf", image: "/assets/diplomas/diploma-html-css-1.jpg" },
    { name: "Ingeniería", year: "2021", file: "diploma-ingenieria.pdf", image: "/assets/diplomas/diploma-ingenieria-1.jpg" },
    { name: "Intro Web", year: "2021", file: "diploma-introweb.pdf", image: "/assets/diplomas/diploma-introweb-1.jpg" },
    { name: "JS Navegador", year: "2021", file: "diploma-javascript-navegador.pdf", image: "/assets/diplomas/diploma-javascript-navegador-1.jpg" },
    { name: "Javascript Práctico", year: "2021", file: "diploma-javascript-practico.pdf", image: "/assets/diplomas/diploma-javascript-practico-1.jpg" },
    { name: "Javascript Profesional", year: "2021", file: "diploma-javascript-profesional.pdf", image: "/assets/diplomas/diploma-javascript-profesional-1.jpg" },
    { name: "NPM", year: "2021", file: "diploma-npm.pdf", image: "/assets/diplomas/diploma-npm-1.jpg" },
    { name: "Pensamiento Lógico (Mislabeled 2018)", year: "2020", file: "diploma-pensamiento-logico-2018.pdf", image: "/assets/diplomas/diploma-pensamiento-logico-2018-1.jpg" },
    { name: "Pensamiento Lógico", year: "2020", file: "diploma-pensamiento-logico.pdf", image: "/assets/diplomas/diploma-pensamiento-logico-1.jpg" },
    { name: "Postman", year: "2021", file: "diploma-postman.pdf", image: "/assets/diplomas/diploma-postman-1.jpg" },
    { name: "Prework 2019", year: "2019", file: "diploma-prework-2019.pdf", image: "/assets/diplomas/diploma-prework-2019-1.jpg" },
    { name: "Programación Básica", year: "2019", file: "diploma-programacion-basica.pdf", image: "/assets/diplomas/diploma-programacion-basica-1.jpg" },
    { name: "Programación Go", year: "2023", file: "diploma-programacion-golang.pdf", image: "/assets/diplomas/diploma-programacion-golang-1.jpg" },
    { name: "React 2019", year: "2019", file: "diploma-react-2019.pdf", image: "/assets/diplomas/diploma-react-2019-1.jpg" },
    { name: "Redes (Mislabeled 2017)", year: "2020", file: "diploma-redes-2017.pdf", image: "/assets/diplomas/diploma-redes-2017-1.jpg" },
    { name: "Scope", year: "2021", file: "diploma-scope.pdf", image: "/assets/diplomas/diploma-scope-1.jpg" },
    { name: "Terminal 2019", year: "2019", file: "diploma-terminal-2019.pdf", image: "/assets/diplomas/diploma-terminal-2019-1.jpg" },
    { name: "CSS Transformaciones", year: "2021", file: "diploma-transformaciones-transiciones-css.pdf", image: "/assets/diplomas/diploma-transformaciones-transiciones-css-1.jpg" }
]

export const LANGUAGES = [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Chinese", level: "Learning" },
    { name: "Russian", level: "Learning" }
]
