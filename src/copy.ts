export type Language = 'es' | 'en';

export const copy = {
  "es": {
    "nav": [
      "Acerca de mí",
      "Habilidades",
      "Proyectos",
      "Contribuciones",
      "Experiencia",
      "Contacto"
    ],
    "skip": "Saltar al contenido",
    "navLabel": "Navegación principal",
    "prefs": "Preferencias",
    "language": "Cambiar idioma a inglés",
    "theme": "Cambiar tema",
    "dark": "Oscuro",
    "light": "Claro",
    "available": "Disponible para trabajar",
    "location": "Sonsonate, El Salvador",
    "intro": "Desarrollo aplicaciones web y móviles, integro APIs REST y valido funcionalidades con pruebas.",
    "workModes": "Presencial · Híbrido · Remoto",
    "view": "Ver proyectos",
    "cv": "Ver CV",
    "downloads": "Versiones públicas del CV",
    "cvPending": "Las versiones públicas del CV están pendientes de autorización.",
    "download": "Descargar CV",
    "about": "Sobre mí",
    "aboutText": "Estudio Técnico de Ingeniería en Desarrollo de Software en ESFE/ÁGAPE y realizo prácticas de frontend en facturación electrónica. Me interesan las aplicaciones web y móviles, la integración de APIs y la calidad del software.",
    "aboutApproach": "Me gusta reproducir problemas, delimitar su causa y comprobar la solución con pruebas. Busco oportunidades junior y colaboraciones freelance acordes a mi experiencia.",
    "languages": "Español nativo · Inglés B1 (autoevaluado)",
    "skills": "Tecnologías y herramientas",
    "skillGroups": [
      "Frontend",
      "Móvil",
      "Backend",
      "Bases de datos",
      "Testing y QA",
      "Herramientas de desarrollo"
    ],
    "projects": "Proyectos destacados",
    "projectIntro": "Aplicaciones, APIs y herramientas que muestran el contexto de cada proyecto y el alcance de mis aportes.",
    "types": {
      "mobile": "Aplicación móvil",
      "web": "Aplicación web",
      "tool": "Herramienta",
      "api": "Backend"
    },
    "repo": "Ver repositorio",
    "problem": "Problema",
    "role": "Aporte comprobado",
    "limit": "Alcance",
    "contributions": "Contribuciones verificadas",
    "contributionsIntro": "Dos cambios atribuibles dentro del proyecto colaborativo ConnectaOficios Mobile.",
    "commits": [
      [
        "Reportes, autenticación y sesión",
        "Cambios en la pantalla de reportes, el contexto de autenticación y la renovación de sesión, con pruebas asociadas."
      ],
      [
        "Pruebas de componentes",
        "Cambios en cuatro archivos de pruebas de pantalla y en el generador de reportes."
      ]
    ],
    "evidence": "Ver cambio en GitHub",
    "experience": "Experiencia y educación",
    "experienceItems": [
      [
        "Prácticas profesionales en curso",
        "Frontend de facturación electrónica",
        "Desarrollo de interfaces con React e integración de funcionalidades mediante APIs REST."
      ],
      [
        "Graduación prevista · febrero de 2027",
        "Técnico de Ingeniería en Desarrollo de Software",
        "ESFE/ÁGAPE"
      ]
    ],
    "contact": "Hablemos de tu proyecto",
    "contactText": "Estoy disponible para oportunidades junior y colaboraciones freelance en desarrollo web, móvil y calidad de software.",
    "description": "Portafolio de Jose Angel Mate Carias, Junior Software Developer en El Salvador. Desarrollo web, móvil, APIs y calidad de software."
  },
  "en": {
    "nav": [
      "About",
      "Skills",
      "Projects",
      "Contributions",
      "Experience",
      "Contact"
    ],
    "skip": "Skip to content",
    "navLabel": "Main navigation",
    "prefs": "Preferences",
    "language": "Switch language to Spanish",
    "theme": "Switch color theme",
    "dark": "Dark",
    "light": "Light",
    "available": "Open to work",
    "location": "Sonsonate, El Salvador",
    "intro": "I build web and mobile applications, integrate REST APIs, and validate features with software tests.",
    "workModes": "On-site · Hybrid · Remote",
    "view": "View projects",
    "cv": "View résumé",
    "downloads": "Public résumé editions",
    "cvPending": "Public résumé editions are pending approval.",
    "download": "Download résumé",
    "about": "About me",
    "aboutText": "I study Software Development Engineering Technology at ESFE/ÁGAPE and am completing a frontend internship in electronic invoicing. I’m interested in web and mobile applications, API integration, and software quality.",
    "aboutApproach": "I like reproducing issues, finding their cause, and checking fixes with tests. I’m open to junior roles and freelance collaborations that fit my experience.",
    "languages": "Native Spanish · English B1 (self-assessed)",
    "skills": "Technical toolkit",
    "skillGroups": [
      "Frontend",
      "Mobile",
      "Backend",
      "Databases",
      "Testing and QA",
      "Development tools"
    ],
    "projects": "Selected projects",
    "projectIntro": "Applications, APIs, and tools with the context and scope of my contributions.",
    "types": {
      "mobile": "Mobile application",
      "web": "Web application",
      "tool": "Tool",
      "api": "Backend"
    },
    "repo": "View repository",
    "problem": "Problem",
    "role": "Verified contribution",
    "limit": "Scope",
    "contributions": "Verified contributions",
    "contributionsIntro": "Two changes attributable to my account within the ConnectaOficios Mobile team project.",
    "commits": [
      [
        "Reporting, authentication, and sessions",
        "Changes to the reporting screen, authentication context, and session renewal, with related tests."
      ],
      [
        "Component testing",
        "Changes to four screen test files and a test results reporter."
      ]
    ],
    "evidence": "View change on GitHub",
    "experience": "Experience and education",
    "experienceItems": [
      [
        "Internship in progress",
        "Electronic invoicing frontend",
        "React interface development and feature integration through REST APIs."
      ],
      [
        "Expected graduation · February 2027",
        "Technical degree in Software Development Engineering",
        "ESFE/ÁGAPE"
      ]
    ],
    "contact": "Let’s talk about your project",
    "contactText": "I’m available for junior roles and freelance collaborations in web and mobile development and software quality.",
    "description": "Portfolio of Jose Angel Mate Carias, Junior Software Developer in El Salvador. Web and mobile development, API integration, and software quality."
  }
};

type ProjectCopy = [description: string, problem: string, context: string, contribution: string | null, limitation: string];

export const projectCopy: Record<Language, ProjectCopy[]> = {
  "es": [
    [
      "Aplicación móvil para conectar clientes y trabajadores.",
      "Facilita el reporte de incidencias desde la app y la continuidad de la sesión.",
      "Proyecto académico de equipo",
      "Cambios en la pantalla de reportes, autenticación, renovación de sesión y pruebas de componentes.",
      "Los flujos integrados requieren servicios REST configurados."
    ],
    [
      "Portal administrativo para usuarios, servicios y reportes.",
      "Reúne las operaciones administrativas en una sola interfaz.",
      "Proyecto académico de equipo",
      "Actualización comprobada de la configuración del enlace de descarga del APK.",
      "Algunos flujos dependen de ambas APIs."
    ],
    [
      "Lector de CSV sin dependencias de ejecución.",
      "Procesa campos entrecomillados y registros malformados según un contrato de entrada y salida.",
      "Reto de programación",
      "Implementación del lector y su punto de entrada.",
      "La implementación se ajusta al contrato del reto."
    ],
    [
      "Sistema web para gestionar infraestructura tecnológica.",
      "Centraliza recursos, incidencias y mantenimiento y presenta indicadores.",
      "Proyecto colaborativo",
      "Cambios en el controlador del dashboard y en las plantillas de indicadores y diseño base.",
      "La ejecución local requiere configurar SQL Server."
    ],
    [
      "API de identidad para cuentas, roles y autenticación.",
      "Centraliza el control de acceso para el portal y la aplicación móvil.",
      "Componente del proyecto de equipo",
      null,
      "El entorno local requiere configurar SQL Server y claves de laboratorio."
    ],
    [
      "API de dominio para perfiles, servicios y solicitudes.",
      "Coordina las operaciones de negocio que comparten el portal y la app.",
      "Componente del proyecto de equipo",
      null,
      "Algunos escenarios integrados dependen de la API de identidad y de datos locales."
    ]
  ],
  "en": [
    [
      "Mobile app that connects customers and service workers.",
      "Helps users report issues in the app and stay signed in.",
      "Academic team project",
      "Changes to reporting screens, authentication, session renewal, and component tests.",
      "Integrated flows require configured REST services."
    ],
    [
      "Administrative portal for users, services, and reports.",
      "Brings administrative operations together in one interface.",
      "Academic team project",
      "Verified update to the APK download link configuration.",
      "Some flows depend on both APIs."
    ],
    [
      "CSV reader with no runtime dependencies.",
      "Handles quoted fields and malformed records under an input/output contract.",
      "Coding challenge",
      "Implementation of the reader and its entry point.",
      "The implementation targets the challenge contract."
    ],
    [
      "Web system for managing technology infrastructure.",
      "Centralizes resources, incidents, and maintenance and displays indicators.",
      "Collaborative project",
      "Changes to the dashboard controller, indicator templates, and base layout.",
      "Local execution requires SQL Server configuration."
    ],
    [
      "Identity API for accounts, roles, and authentication.",
      "Centralizes access control for the web portal and mobile app.",
      "Team project component",
      null,
      "Local setup requires SQL Server and lab-only keys."
    ],
    [
      "Domain API for profiles, services, and requests.",
      "Coordinates business operations shared by the portal and mobile app.",
      "Team project component",
      null,
      "Some integration scenarios depend on the identity API and local data."
    ]
  ]
};
