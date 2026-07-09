"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ApiOutlined,
  AppstoreOutlined,
  ArrowRightOutlined,
  AuditOutlined,
  BranchesOutlined,
  CalendarOutlined,
  CheckCircleFilled,
  CloseOutlined,
  CloudServerOutlined,
  CodeOutlined,
  ControlOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  DownOutlined,
  EnvironmentOutlined,
  FileSearchOutlined,
  FundProjectionScreenOutlined,
  LineChartOutlined,
  LockOutlined,
  MailOutlined,
  MenuOutlined,
  MessageOutlined,
  MonitorOutlined,
  MoonOutlined,
  PartitionOutlined,
  PieChartOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  SendOutlined,
  SettingOutlined,
  ShopOutlined,
  SunOutlined,
  SyncOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  ToolOutlined
} from "@ant-design/icons";
import {
  Button,
  Checkbox,
  ConfigProvider,
  Form,
  Input,
  Select,
  Steps,
  Tag,
  message
} from "antd";

type Product = {
  name: string;
  slug: "givesmile" | "lioncore" | "lionsignage" | "lionloyalty";
  subtitle: string;
  description: string;
  accent: string;
  icon: ReactNode;
  tags: string[];
  metric: string;
  metricLabel: string;
  useCases: string[];
};

type ProjectLeadValues = {
  name: string;
  company: string;
  email: string;
  phone?: string;
  role?: string;
  sector?: string;
  companySize?: string;
  projectTypes?: string[];
  objective: string;
  currentSituation?: string;
  integrations?: string[];
  platforms?: string[];
  usersCount?: string;
  urgency?: string;
  budget?: string;
  timeline?: string;
  hasRfp?: boolean;
  message: string;
  privacy?: boolean;
};

type AiChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type AiChatResponse = {
  reply: string;
  leadDraft: Partial<ProjectLeadValues>;
  readyToConfirm: boolean;
};

type AiChatPosition = "bottom-left" | "bottom-right" | "top-left" | "top-right";
type LanguageCode = "es" | "en" | "de" | "fr" | "ca";

const languages: {
  code: LanguageCode;
  flagSrc?: string;
  label: string;
  shortLabel: string;
  htmlLang: string;
}[] = [
    { code: "es", flagSrc: "/flags/esp.png", label: "Español", shortLabel: "ES", htmlLang: "es" },
    { code: "en", flagSrc: "/flags/uk.png", label: "English", shortLabel: "EN", htmlLang: "en" },
    { code: "de", flagSrc: "/flags/ger.png", label: "Deutsch", shortLabel: "DE", htmlLang: "de" },
    { code: "fr", flagSrc: "/flags/fr.png", label: "Français", shortLabel: "FR", htmlLang: "fr" },
    { code: "ca", flagSrc: "/flags/cat.png", label: "Català", shortLabel: "CAT", htmlLang: "ca" }
  ];

const languageNames: Record<LanguageCode, string> = {
  es: "Spanish",
  en: "English",
  de: "German",
  fr: "French",
  ca: "Catalan"
};

const languageCopy: Record<Exclude<LanguageCode, "es">, Record<string, string>> = {
  en: {
    "Abajo izquierda": "Bottom left",
    "Abajo derecha": "Bottom right",
    "Arriba izquierda": "Top left",
    "Arriba derecha": "Top right",
    Empezar: "Start",
    "Software empresarial, de la idea a producción": "Business software, from idea to production",
    "Descubre cómo convertimos procesos, datos e integraciones en plataformas B2B listas para operar.": "See how we turn processes, data and integrations into B2B platforms ready to operate.",
    "Software a medida": "Custom software",
    "Aplicaciones web, paneles internos, portales y backends robustos.": "Web apps, internal dashboards, portals and robust backends.",
    "Integraciones API": "API integrations",
    "ERP, CRM, pagos, dispositivos, Supabase y sistemas legacy.": "ERP, CRM, payments, devices, Supabase and legacy systems.",
    Automatización: "Automation",
    "Flujos, validaciones, alertas y reducción de tareas manuales.": "Workflows, validations, alerts and fewer manual tasks.",
    Contactar: "Contact",
    Productos: "Products",
    "Suite Lion y soluciones listas para adaptar": "Lion Suite and ready-to-adapt solutions",
    "Productos propios que muestran cómo conectamos negocio, UX, datos y operación en una sola plataforma.": "Our own products show how we connect business, UX, data and operations in one platform.",
    "Marketplace solidario, pagos, logística y trazabilidad.": "Social-impact marketplace, payments, logistics and traceability.",
    "Gestión laboral, documentos, permisos y control interno.": "Workforce management, documents, permissions and internal control.",
    "Cartelería digital, playlists, pantallas y Android.": "Digital signage, playlists, screens and Android.",
    "Puntos, campañas, CRM y analítica de recurrencia.": "Points, campaigns, CRM and retention analytics.",
    "Ver suite completa": "View full suite",
    Recursos: "Resources",
    "Guías para decidir alcance y prioridad": "Guides to decide scope and priority",
    "Sectores, método y señales técnicas para acotar alcance antes de invertir en desarrollo.": "Sectors, method and technical signals to define scope before investing in development.",
    Sectores: "Sectors",
    "Industria, retail, logística, salud, educación y hospitality.": "Industry, retail, logistics, healthcare, education and hospitality.",
    Método: "Method",
    "Contacto inicial, prototipo, construcción y evolución con datos.": "Initial contact, prototype, build and data-led evolution.",
    "Stack operativo": "Operational stack",
    "Roles, auditoría, analítica, despliegues e integraciones.": "Roles, audit, analytics, deployments and integrations.",
    "Preparar alcance": "Prepare scope",
    Capacidades: "Capabilities",
    Proceso: "Process",
    Contacto: "Contact",
    "Automatizar backoffice": "Automate back office",
    "Conectar ERP y tienda": "Connect ERP and store",
    "Lanzar SaaS B2B": "Launch B2B SaaS",
    "Digitalizar pantallas": "Digitize screens",
    "Medir operaciones": "Measure operations",
    "Software industrial": "Industrial software",
    "Aplicaciones web": "Web applications",
    "Producto SaaS": "SaaS product",
    "Analítica operativa": "Operational analytics",
    Marketplaces: "Marketplaces",
    "Paneles internos": "Internal dashboards",
    "Marketplace solidario y operaciones de donación": "Social-impact marketplace and donation operations",
    "Flujos de donación, marketplace, pagos, logística y trazabilidad para organizaciones que necesitan confianza desde el primer clic.": "Donation flows, marketplace, payments, logistics and traceability for organizations that need trust from the first click.",
    Pagos: "Payments",
    Logística: "Logistics",
    Impacto: "Impact",
    "4 capas": "4 layers",
    "de control operativo": "of operational control",
    Campañas: "Campaigns",
    "Stock reservado": "Reserved stock",
    "Entrega coordinada": "Coordinated delivery",
    "Núcleo de gestión para equipos y procesos": "Management core for teams and processes",
    "Control horario, documentos, asistencia, permisos y paneles de gestión para compañías que necesitan orden sin fricción.": "Time tracking, documents, attendance, permissions and management panels for companies that need order without friction.",
    RRHH: "HR",
    Control: "Control",
    "del ciclo laboral": "of the employee lifecycle",
    Turnos: "Shifts",
    Documentos: "Documents",
    Permisos: "Permissions",
    "Cartelería digital con sincronización inteligente": "Digital signage with smart synchronization",
    "Gestión de pantallas, playlists, contenido offline y dispositivos Android para retail, industria, hospitality y comunicación interna.": "Screen management, playlists, offline content and Android devices for retail, industry, hospitality and internal communication.",
    "emisión controlada": "controlled broadcasting",
    Playlists: "Playlists",
    Pantallas: "Screens",
    "Fidelización, puntos y campañas medibles": "Loyalty, points and measurable campaigns",
    "Programas de puntos, tarjetas digitales, campañas segmentadas y analítica para convertir recurrencia en crecimiento medible.": "Points programs, digital cards, segmented campaigns and analytics to turn repeat business into measurable growth.",
    Puntos: "Points",
    "potencial de recurrencia": "retention potential",
    Segmentos: "Segments",
    Industria: "Industry",
    "Trazabilidad, paneles de planta, automatización, mantenimientos e integraciones con sistemas existentes.": "Traceability, factory dashboards, automation, maintenance and integrations with existing systems.",
    "Retail y franquicias": "Retail and franchises",
    "Operaciones multi-sede, fidelización, cartelería digital, reporting comercial y herramientas para tienda.": "Multi-site operations, loyalty, digital signage, commercial reporting and store tools.",
    "Estados, rutas, incidencias, inventario, documentación y visibilidad para equipos distribuidos.": "Statuses, routes, incidents, inventory, documentation and visibility for distributed teams.",
    "Salud y servicios": "Healthcare and services",
    "Portales, reservas, procesos internos, control documental y experiencias seguras para usuarios.": "Portals, bookings, internal processes, document control and secure user experiences.",
    Educación: "Education",
    "Plataformas de gestión, comunicación, analítica, automatización administrativa y entornos privados.": "Management platforms, communication, analytics, administrative automation and private environments.",
    Hospitality: "Hospitality",
    "Experiencias digitales, operaciones, pantallas, integraciones y herramientas para equipos presenciales.": "Digital experiences, operations, screens, integrations and tools for on-site teams.",
    "Arquitectura SaaS": "SaaS architecture",
    "Multi-tenant, roles, permisos, facturación, auditoría y despliegues preparados para crecer.": "Multi-tenant, roles, permissions, billing, audit and deployments prepared to scale.",
    "Conectamos ERP, CRM, pasarelas de pago, dispositivos, servicios externos y sistemas legacy.": "We connect ERP, CRM, payment gateways, devices, external services and legacy systems.",
    "Datos y analítica": "Data and analytics",
    "Modelado de datos, KPIs, cuadros de mando, alertas y reporting útil para dirección.": "Data modeling, KPIs, dashboards, alerts and useful executive reporting.",
    "Producto digital": "Digital product",
    "Diseño UX, frontend moderno, backends robustos, PWA, móvil y operación continua.": "UX design, modern frontend, robust backends, PWA, mobile and continuous operations.",
    Seguridad: "Security",
    "Autenticación, autorización, protección de datos, trazabilidad y buenas prácticas desde el diseño.": "Authentication, authorization, data protection, traceability and best practices from design.",
    "Flujos internos, validaciones, notificaciones, colas de trabajo y reducción de tareas manuales.": "Internal workflows, validations, notifications, work queues and fewer manual tasks.",
    Prototipo: "Prototype",
    Construcción: "Build",
    Evolución: "Evolution"
  },
  de: {},
  fr: {},
  ca: {}
};

function translate(language: LanguageCode, text: string) {
  if (language === "es") return text;
  return languageCopy[language][text] ?? text;
}

function isLanguageCode(value: string | null): value is LanguageCode {
  return languages.some((language) => language.code === value);
}

function detectBrowserLanguage(): LanguageCode {
  if (typeof navigator === "undefined") return "es";

  const browserLanguages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const browserLanguage of browserLanguages) {
    const normalized = browserLanguage.toLowerCase();
    const baseLanguage = normalized.split("-")[0];

    if (isLanguageCode(baseLanguage)) {
      return baseLanguage;
    }

    if (normalized === "ca-es" || normalized.startsWith("ca-")) {
      return "ca";
    }
  }

  return "es";
}

Object.assign(languageCopy.en, {
  "Navegación principal": "Main navigation",
  Idioma: "Language",
  "Activar modo claro": "Enable light mode",
  "Activar modo oscuro": "Enable dark mode",
  "Modo claro": "Light mode",
  "Modo oscuro": "Dark mode",
  Claro: "Light",
  Oscuro: "Dark",
  "Cerrar menú": "Close menu",
  "Abrir menú": "Open menu",
  "Empresa española de software B2B": "Spanish B2B software company",
  "Software moderno para empresas: plataformas a medida, productos SaaS, automatización e integraciones diseñadas para operar con claridad desde el primer despliegue.": "Modern software for companies: custom platforms, SaaS products, automation and integrations designed to operate clearly from the first deployment.",
  "Ver productos": "View products",
  "Casos habituales": "Common cases",
  "Resumen de Lion Informatics": "Lion Informatics overview",
  España: "Spain",
  "Ingeniería cercana para compañías en España y Unión Europea.": "Close engineering for companies in Spain and the European Union.",
  "SaaS + a medida": "SaaS + custom",
  "Producto, plataforma e integraciones en un mismo ciclo.": "Product, platform and integrations in one cycle.",
  "Qué construimos": "What we build",
  "Plataformas que convierten procesos complejos en operación clara.": "Platforms that turn complex processes into clear operations.",
  "Productos propios y soluciones listas para adaptar.": "Own products and ready-to-adapt solutions.",
  "Sistema operativo": "Operating system",
  "Diseñamos la interfaz y también lo que ocurre detrás.": "We design the interface and what happens behind it.",
  "Software para compañías con operaciones reales, no solo pantallas bonitas.": "Software for companies with real operations, not just pretty screens.",
  "Todo lo necesario para llevar un producto digital de idea a operación.": "Everything needed to take a digital product from idea to operation.",
  "Un proceso directo para construir con menos incertidumbre.": "A direct process to build with less uncertainty.",
  "Antes de empezar": "Before starting",
  "Preguntas que conviene resolver pronto.": "Questions worth resolving early.",
  "Cuéntanos qué sistema necesita tu empresa.": "Tell us what system your company needs.",
  "España · remoto y presencial según proyecto": "Spain · remote and on-site depending on the project",
  "Datos usados solo para valorar la solicitud": "Data used only to assess the request",
  "Chat con IA": "AI chat",
  "Servicios, productos y proyectos": "Services, products and projects",
  "Configurar posición del chat": "Configure chat position",
  "Cerrar chat": "Close chat",
  "Posición del chat": "Chat position",
  "Escribiendo...": "Typing...",
  "¿Quieres enviar estos datos para que Lion Informatics te contacte?": "Do you want to send this data so Lion Informatics can contact you?",
  "Enviar datos": "Send data",
  "Mensaje para Lion AI": "Message for Lion AI",
  "Pregunta sobre Lion Informatics...": "Ask about Lion Informatics...",
  "Enviar mensaje": "Send message",
  "Cerrar chat con IA": "Close AI chat",
  "Abrir chat con IA": "Open AI chat",
  Datos: "Details",
  "Nombre completo": "Full name",
  "Indica tu nombre.": "Enter your name.",
  Empresa: "Company",
  "Indica la empresa.": "Enter the company.",
  "Email corporativo": "Business email",
  "Indica un email.": "Enter an email.",
  "Indica un email válido.": "Enter a valid email.",
  Teléfono: "Phone",
  "Cargo o responsabilidad": "Role or responsibility",
  Proyecto: "Project",
  Sector: "Sector",
  "Selecciona un sector.": "Select a sector.",
  "Selecciona el sector": "Select the sector",
  Otro: "Other",
  "Tamaño de empresa": "Company size",
  "Número de empleados": "Number of employees",
  "Más de 1000": "More than 1000",
  "Tipo de proyecto": "Project type",
  "Selecciona al menos una opción.": "Select at least one option.",
  "Automatización interna": "Internal automation",
  "Integración con sistemas": "Systems integration",
  "Portal web o app": "Web portal or app",
  "Modernización de sistema": "System modernization",
  "E-commerce o marketplace": "E-commerce or marketplace",
  "Analítica y reporting": "Analytics and reporting",
  "Objetivo principal": "Main objective",
  "Resume el objetivo del proyecto.": "Summarize the project objective.",
  Alcance: "Scope",
  "Situación actual": "Current situation",
  "Integraciones necesarias": "Required integrations",
  Plataformas: "Platforms",
  "Usuarios previstos": "Expected users",
  Plan: "Plan",
  Prioridad: "Priority",
  "Presupuesto estimado": "Estimated budget",
  "Plazo objetivo": "Target timeline",
  "Notas finales": "Final notes",
  Atrás: "Back",
  Continuar: "Continue",
  "Enviar solicitud": "Send request",
  "En producción": "In production",
  Explorar: "Explore",
  Operación: "Operation",
  Integraciones: "Integrations",
  Analítica: "Analytics",
  Alertas: "Alerts",
  Paneles: "Panels"
});

Object.assign(languageCopy.de, {
  Empezar: "Start",
  Productos: "Produkte",
  Recursos: "Ressourcen",
  Sectores: "Branchen",
  Capacidades: "Fähigkeiten",
  Proceso: "Prozess",
  Contacto: "Kontakt",
  Contactar: "Kontakt aufnehmen",
  "Navegación principal": "Hauptnavigation",
  Idioma: "Sprache",
  Claro: "Hell",
  Oscuro: "Dunkel",
  "Modo claro": "Heller Modus",
  "Modo oscuro": "Dunkler Modus",
  "Cerrar menú": "Menü schließen",
  "Abrir menú": "Menü öffnen",
  "Empresa española de software B2B": "Spanisches B2B-Softwareunternehmen",
  "Software moderno para empresas: plataformas a medida, productos SaaS, automatización e integraciones diseñadas para operar con claridad desde el primer despliegue.": "Moderne Software für Unternehmen: individuelle Plattformen, SaaS-Produkte, Automatisierung und Integrationen, die ab dem ersten Deployment klar betrieben werden können.",
  "Ver productos": "Produkte ansehen",
  "Casos habituales": "Typische Fälle",
  España: "Spanien",
  "Ingeniería cercana para compañías en España y Unión Europea.": "Nahe Engineering-Unterstützung für Unternehmen in Spanien und der Europäischen Union.",
  "SaaS + a medida": "SaaS + individuell",
  "Producto, plataforma e integraciones en un mismo ciclo.": "Produkt, Plattform und Integrationen in einem Zyklus.",
  "Qué construimos": "Was wir bauen",
  "Plataformas que convierten procesos complejos en operación clara.": "Plattformen, die komplexe Prozesse in klare Abläufe verwandeln.",
  "Suite Lion": "Lion Suite",
  "Productos propios y soluciones listas para adaptar.": "Eigene Produkte und anpassbare Lösungen.",
  "Sistema operativo": "Betriebssystem",
  "Diseñamos la interfaz y también lo que ocurre detrás.": "Wir gestalten die Oberfläche und auch das, was dahinter passiert.",
  "Software para compañías con operaciones reales, no solo pantallas bonitas.": "Software für Unternehmen mit echten Abläufen, nicht nur schönen Oberflächen.",
  "Todo lo necesario para llevar un producto digital de idea a operación.": "Alles, um ein digitales Produkt von der Idee in den Betrieb zu bringen.",
  Método: "Methode",
  "Un proceso directo para construir con menos incertidumbre.": "Ein direkter Prozess, um mit weniger Unsicherheit zu bauen.",
  "Antes de empezar": "Vor dem Start",
  "Preguntas que conviene resolver pronto.": "Fragen, die früh geklärt werden sollten.",
  "Cuéntanos qué sistema necesita tu empresa.": "Erzählen Sie uns, welches System Ihr Unternehmen braucht.",
  Datos: "Daten",
  Proyecto: "Projekt",
  Alcance: "Umfang",
  Plan: "Plan",
  "Nombre completo": "Vollständiger Name",
  Empresa: "Unternehmen",
  "Email corporativo": "Geschäftliche E-Mail",
  Teléfono: "Telefon",
  Sector: "Branche",
  "Tipo de proyecto": "Projekttyp",
  "Objetivo principal": "Hauptziel",
  "Situación actual": "Aktuelle Situation",
  "Integraciones necesarias": "Benötigte Integrationen",
  Plataformas: "Plattformen",
  Prioridad: "Priorität",
  "Presupuesto estimado": "Geschätztes Budget",
  "Plazo objetivo": "Zielzeitraum",
  "Notas finales": "Abschließende Hinweise",
  Atrás: "Zurück",
  Continuar: "Weiter",
  "Enviar solicitud": "Anfrage senden",
  "Chat con IA": "KI-Chat",
  "Escribiendo...": "Schreibt...",
  "Enviar datos": "Daten senden"
});

Object.assign(languageCopy.fr, {
  Empezar: "Commencer",
  Productos: "Produits",
  Recursos: "Ressources",
  Sectores: "Secteurs",
  Capacidades: "Capacités",
  Proceso: "Processus",
  Contacto: "Contact",
  Contactar: "Contacter",
  "Navegación principal": "Navigation principale",
  Idioma: "Langue",
  Claro: "Clair",
  Oscuro: "Sombre",
  "Modo claro": "Mode clair",
  "Modo oscuro": "Mode sombre",
  "Cerrar menú": "Fermer le menu",
  "Abrir menú": "Ouvrir le menu",
  "Empresa española de software B2B": "Entreprise espagnole de logiciels B2B",
  "Software moderno para empresas: plataformas a medida, productos SaaS, automatización e integraciones diseñadas para operar con claridad desde el primer despliegue.": "Logiciels modernes pour entreprises : plateformes sur mesure, produits SaaS, automatisation et intégrations conçues pour fonctionner clairement dès le premier déploiement.",
  "Ver productos": "Voir les produits",
  "Casos habituales": "Cas fréquents",
  España: "Espagne",
  "Ingeniería cercana para compañías en España y Unión Europea.": "Ingénierie de proximité pour les entreprises en Espagne et dans l’Union européenne.",
  "SaaS + a medida": "SaaS + sur mesure",
  "Producto, plataforma e integraciones en un mismo ciclo.": "Produit, plateforme et intégrations dans un même cycle.",
  "Qué construimos": "Ce que nous construisons",
  "Plataformas que convierten procesos complejos en operación clara.": "Des plateformes qui transforment des processus complexes en opérations claires.",
  "Suite Lion": "Suite Lion",
  "Productos propios y soluciones listas para adaptar.": "Produits propres et solutions prêtes à adapter.",
  "Sistema operativo": "Système opérationnel",
  "Diseñamos la interfaz y también lo que ocurre detrás.": "Nous concevons l’interface et aussi ce qui se passe derrière.",
  "Software para compañías con operaciones reales, no solo pantallas bonitas.": "Logiciel pour des entreprises avec de vraies opérations, pas seulement de beaux écrans.",
  "Todo lo necesario para llevar un producto digital de idea a operación.": "Tout le nécessaire pour mener un produit numérique de l’idée à l’exploitation.",
  Método: "Méthode",
  "Un proceso directo para construir con menos incertidumbre.": "Un processus direct pour construire avec moins d’incertitude.",
  "Antes de empezar": "Avant de commencer",
  "Preguntas que conviene resolver pronto.": "Questions à résoudre tôt.",
  "Cuéntanos qué sistema necesita tu empresa.": "Dites-nous de quel système votre entreprise a besoin.",
  Datos: "Coordonnées",
  Proyecto: "Projet",
  Alcance: "Périmètre",
  Plan: "Plan",
  "Nombre completo": "Nom complet",
  Empresa: "Entreprise",
  "Email corporativo": "Email professionnel",
  Teléfono: "Téléphone",
  Sector: "Secteur",
  "Tipo de proyecto": "Type de projet",
  "Objetivo principal": "Objectif principal",
  "Situación actual": "Situation actuelle",
  "Integraciones necesarias": "Intégrations nécessaires",
  Plataformas: "Plateformes",
  Prioridad: "Priorité",
  "Presupuesto estimado": "Budget estimé",
  "Plazo objetivo": "Délai cible",
  "Notas finales": "Notes finales",
  Atrás: "Retour",
  Continuar: "Continuer",
  "Enviar solicitud": "Envoyer la demande",
  "Chat con IA": "Chat IA",
  "Escribiendo...": "Écriture...",
  "Enviar datos": "Envoyer les données"
});

Object.assign(languageCopy.ca, {
  Empezar: "Començar",
  Productos: "Productes",
  Recursos: "Recursos",
  Sectores: "Sectors",
  Capacidades: "Capacitats",
  Proceso: "Procés",
  Contacto: "Contacte",
  Contactar: "Contactar",
  "Navegación principal": "Navegació principal",
  Idioma: "Idioma",
  Claro: "Clar",
  Oscuro: "Fosc",
  "Modo claro": "Mode clar",
  "Modo oscuro": "Mode fosc",
  "Cerrar menú": "Tancar menú",
  "Abrir menú": "Obrir menú",
  "Empresa española de software B2B": "Empresa espanyola de programari B2B",
  "Software moderno para empresas: plataformas a medida, productos SaaS, automatización e integraciones diseñadas para operar con claridad desde el primer despliegue.": "Programari modern per a empreses: plataformes a mida, productes SaaS, automatització i integracions dissenyades per operar amb claredat des del primer desplegament.",
  "Ver productos": "Veure productes",
  "Casos habituales": "Casos habituals",
  España: "Espanya",
  "Ingeniería cercana para compañías en España y Unión Europea.": "Enginyeria propera per a empreses d’Espanya i de la Unió Europea.",
  "SaaS + a medida": "SaaS + a mida",
  "Producto, plataforma e integraciones en un mismo ciclo.": "Producte, plataforma i integracions en un mateix cicle.",
  "Qué construimos": "Què construïm",
  "Plataformas que convierten procesos complejos en operación clara.": "Plataformes que converteixen processos complexos en una operació clara.",
  "Suite Lion": "Suite Lion",
  "Productos propios y soluciones listas para adaptar.": "Productes propis i solucions llestes per adaptar.",
  "Sistema operativo": "Sistema operatiu",
  "Diseñamos la interfaz y también lo que ocurre detrás.": "Dissenyem la interfície i també el que passa al darrere.",
  "Software para compañías con operaciones reales, no solo pantallas bonitas.": "Programari per a empreses amb operacions reals, no només pantalles boniques.",
  "Todo lo necesario para llevar un producto digital de idea a operación.": "Tot el necessari per portar un producte digital de la idea a l’operació.",
  Método: "Mètode",
  "Un proceso directo para construir con menos incertidumbre.": "Un procés directe per construir amb menys incertesa.",
  "Antes de empezar": "Abans de començar",
  "Preguntas que conviene resolver pronto.": "Preguntes que convé resoldre aviat.",
  "Cuéntanos qué sistema necesita tu empresa.": "Explica’ns quin sistema necessita la teva empresa.",
  Datos: "Dades",
  Proyecto: "Projecte",
  Alcance: "Abast",
  Plan: "Pla",
  "Nombre completo": "Nom complet",
  Empresa: "Empresa",
  "Email corporativo": "Email corporatiu",
  Teléfono: "Telèfon",
  Sector: "Sector",
  "Tipo de proyecto": "Tipus de projecte",
  "Objetivo principal": "Objectiu principal",
  "Situación actual": "Situació actual",
  "Integraciones necesarias": "Integracions necessàries",
  Plataformas: "Plataformes",
  Prioridad: "Prioritat",
  "Presupuesto estimado": "Pressupost estimat",
  "Plazo objetivo": "Termini objectiu",
  "Notas finales": "Notes finals",
  Atrás: "Enrere",
  Continuar: "Continuar",
  "Enviar solicitud": "Enviar sol·licitud",
  "Chat con IA": "Xat amb IA",
  "Escribiendo...": "Escrivint...",
  "Enviar datos": "Enviar dades"
});

Object.assign(languageCopy.de, {
  "Software empresarial, de la idea a producción": "Unternehmenssoftware von der Idee bis zur Produktion",
  "Descubre cómo convertimos procesos, datos e integraciones en plataformas B2B listas para operar.": "Entdecken Sie, wie wir Prozesse, Daten und Integrationen in betriebsbereite B2B-Plattformen verwandeln.",
  "Aplicaciones web, paneles internos, portales y backends robustos.": "Webanwendungen, interne Dashboards, Portale und robuste Backends.",
  "Integraciones API": "API-Integrationen",
  "ERP, CRM, pagos, dispositivos, Supabase y sistemas legacy.": "ERP, CRM, Zahlungen, Geräte, Supabase und Legacy-Systeme.",
  Automatización: "Automatisierung",
  "Flujos, validaciones, alertas y reducción de tareas manuales.": "Workflows, Validierungen, Warnmeldungen und weniger manuelle Aufgaben.",
  "Suite Lion y soluciones listas para adaptar": "Lion Suite und anpassbare Lösungen",
  "Productos propios que muestran cómo conectamos negocio, UX, datos y operación en una sola plataforma.": "Eigene Produkte, die zeigen, wie wir Geschäft, UX, Daten und Betrieb in einer Plattform verbinden.",
  "Marketplace solidario, pagos, logística y trazabilidad.": "Solidarischer Marketplace, Zahlungen, Logistik und Rückverfolgbarkeit.",
  "Gestión laboral, documentos, permisos y control interno.": "Personalverwaltung, Dokumente, Berechtigungen und interne Kontrolle.",
  "Cartelería digital, playlists, pantallas y Android.": "Digital Signage, Playlists, Bildschirme und Android.",
  "Puntos, campañas, CRM y analítica de recurrencia.": "Punkte, Kampagnen, CRM und Wiederkaufsanalyse.",
  "Ver suite completa": "Komplette Suite ansehen",
  "Guías para decidir alcance y prioridad": "Leitfäden für Umfang und Priorität",
  "Sectores, método y señales técnicas para acotar alcance antes de invertir en desarrollo.": "Branchen, Methode und technische Signale, um den Umfang vor der Entwicklung zu klären.",
  "Industria, retail, logística, salud, educación y hospitality.": "Industrie, Einzelhandel, Logistik, Gesundheit, Bildung und Hospitality.",
  "Contacto inicial, prototipo, construcción y evolución con datos.": "Erstkontakt, Prototyp, Entwicklung und datenbasierte Weiterentwicklung.",
  "Stack operativo": "Operativer Stack",
  "Roles, auditoría, analítica, despliegues e integraciones.": "Rollen, Audit, Analytik, Deployments und Integrationen.",
  "Preparar alcance": "Umfang vorbereiten",
  "Automatizar backoffice": "Backoffice automatisieren",
  "Conectar ERP y tienda": "ERP und Shop verbinden",
  "Lanzar SaaS B2B": "B2B-SaaS starten",
  "Digitalizar pantallas": "Bildschirme digitalisieren",
  "Medir operaciones": "Abläufe messen",
  "Software industrial": "Industriesoftware",
  "Aplicaciones web": "Webanwendungen",
  "Producto SaaS": "SaaS-Produkt",
  "Analítica operativa": "Operative Analytik",
  Marketplaces: "Marketplaces",
  "Paneles internos": "Interne Dashboards",
  "Marketplace solidario y operaciones de donación": "Solidarischer Marketplace und Spendenbetrieb",
  "Flujos de donación, marketplace, pagos, logística y trazabilidad para organizaciones que necesitan confianza desde el primer clic.": "Spendenflüsse, Marketplace, Zahlungen, Logistik und Rückverfolgbarkeit für Organisationen, die Vertrauen ab dem ersten Klick brauchen.",
  Pagos: "Zahlungen",
  Logística: "Logistik",
  Impacto: "Wirkung",
  "4 capas": "4 Ebenen",
  "de control operativo": "operativer Kontrolle",
  Campañas: "Kampagnen",
  "Stock reservado": "Reservierter Bestand",
  "Entrega coordinada": "Koordinierte Lieferung",
  "Núcleo de gestión para equipos y procesos": "Managementkern für Teams und Prozesse",
  "Control horario, documentos, asistencia, permisos y paneles de gestión para compañías que necesitan orden sin fricción.": "Zeiterfassung, Dokumente, Anwesenheit, Berechtigungen und Managementpanels für Unternehmen, die Ordnung ohne Reibung brauchen.",
  "del ciclo laboral": "des Mitarbeiterzyklus",
  Turnos: "Schichten",
  Documentos: "Dokumente",
  Permisos: "Berechtigungen",
  "Cartelería digital con sincronización inteligente": "Digital Signage mit intelligenter Synchronisierung",
  "Gestión de pantallas, playlists, contenido offline y dispositivos Android para retail, industria, hospitality y comunicación interna.": "Bildschirmverwaltung, Playlists, Offline-Inhalte und Android-Geräte für Retail, Industrie, Hospitality und interne Kommunikation.",
  "emisión controlada": "kontrollierte Ausstrahlung",
  Pantallas: "Bildschirme",
  "Fidelización, puntos y campañas medibles": "Loyalty, Punkte und messbare Kampagnen",
  "Programas de puntos, tarjetas digitales, campañas segmentadas y analítica para convertir recurrencia en crecimiento medible.": "Punkteprogramme, digitale Karten, segmentierte Kampagnen und Analytik, um Wiederkehr in messbares Wachstum zu verwandeln.",
  Puntos: "Punkte",
  "potencial de recurrencia": "Wiederkehrpotenzial",
  "Trazabilidad, paneles de planta, automatización, mantenimientos e integraciones con sistemas existentes.": "Rückverfolgbarkeit, Werksdashboards, Automatisierung, Wartung und Integrationen mit bestehenden Systemen.",
  "Retail y franquicias": "Retail und Franchise",
  "Operaciones multi-sede, fidelización, cartelería digital, reporting comercial y herramientas para tienda.": "Multi-Standort-Betrieb, Loyalty, Digital Signage, Vertriebsreporting und Store-Tools.",
  "Salud y servicios": "Gesundheit und Dienstleistungen",
  "Arquitectura SaaS": "SaaS-Architektur",
  "Datos y analítica": "Daten und Analytik",
  "Producto digital": "Digitales Produkt",
  Seguridad: "Sicherheit",
  "menos ruido": "weniger Rauschen",
  "más control": "mehr Kontrolle",
  "mejor adopción": "bessere Akzeptanz",
  "¿Trabajáis solo productos propios?": "Arbeiten Sie nur an eigenen Produkten?",
  "¿Podemos empezar si el alcance no está cerrado?": "Können wir starten, wenn der Umfang noch nicht feststeht?",
  "¿Qué pasa si ya tenemos software interno?": "Was passiert, wenn wir bereits interne Software haben?"
});

Object.assign(languageCopy.fr, {
  "Software empresarial, de la idea a producción": "Logiciel d’entreprise, de l’idée à la production",
  "Descubre cómo convertimos procesos, datos e integraciones en plataformas B2B listas para operar.": "Découvrez comment nous transformons processus, données et intégrations en plateformes B2B prêtes à fonctionner.",
  "Aplicaciones web, paneles internos, portales y backends robustos.": "Applications web, tableaux de bord internes, portails et backends robustes.",
  "Integraciones API": "Intégrations API",
  "ERP, CRM, pagos, dispositivos, Supabase y sistemas legacy.": "ERP, CRM, paiements, appareils, Supabase et systèmes legacy.",
  Automatización: "Automatisation",
  "Flujos, validaciones, alertas y reducción de tareas manuales.": "Flux, validations, alertes et réduction des tâches manuelles.",
  "Suite Lion y soluciones listas para adaptar": "Suite Lion et solutions prêtes à adapter",
  "Productos propios que muestran cómo conectamos negocio, UX, datos y operación en una sola plataforma.": "Produits propres montrant comment nous relions métier, UX, données et opérations dans une seule plateforme.",
  "Marketplace solidario, pagos, logística y trazabilidad.": "Marketplace solidaire, paiements, logistique et traçabilité.",
  "Gestión laboral, documentos, permisos y control interno.": "Gestion RH, documents, permissions et contrôle interne.",
  "Cartelería digital, playlists, pantallas y Android.": "Affichage dynamique, playlists, écrans et Android.",
  "Puntos, campañas, CRM y analítica de recurrencia.": "Points, campagnes, CRM et analyse de récurrence.",
  "Ver suite completa": "Voir la suite complète",
  "Guías para decidir alcance y prioridad": "Guides pour décider du périmètre et des priorités",
  "Sectores, método y señales técnicas para acotar alcance antes de invertir en desarrollo.": "Secteurs, méthode et signaux techniques pour cadrer avant d’investir dans le développement.",
  "Industria, retail, logística, salud, educación y hospitality.": "Industrie, retail, logistique, santé, éducation et hospitality.",
  "Contacto inicial, prototipo, construcción y evolución con datos.": "Premier contact, prototype, construction et évolution par les données.",
  "Stack operativo": "Stack opérationnel",
  "Roles, auditoría, analítica, despliegues e integraciones.": "Rôles, audit, analytique, déploiements et intégrations.",
  "Preparar alcance": "Préparer le périmètre",
  "Automatizar backoffice": "Automatiser le back-office",
  "Conectar ERP y tienda": "Connecter ERP et boutique",
  "Lanzar SaaS B2B": "Lancer un SaaS B2B",
  "Digitalizar pantallas": "Digitaliser les écrans",
  "Medir operaciones": "Mesurer les opérations",
  "Software industrial": "Logiciel industriel",
  "Aplicaciones web": "Applications web",
  "Producto SaaS": "Produit SaaS",
  "Analítica operativa": "Analytique opérationnelle",
  Marketplaces: "Marketplaces",
  "Paneles internos": "Tableaux internes",
  "menos ruido": "moins de bruit",
  "más control": "plus de contrôle",
  "mejor adopción": "meilleure adoption",
  "¿Trabajáis solo productos propios?": "Travaillez-vous uniquement sur vos propres produits ?",
  "¿Podemos empezar si el alcance no está cerrado?": "Peut-on commencer si le périmètre n’est pas encore fermé ?",
  "¿Qué pasa si ya tenemos software interno?": "Que se passe-t-il si nous avons déjà un logiciel interne ?"
});

Object.assign(languageCopy.ca, {
  "Software empresarial, de la idea a producción": "Programari empresarial, de la idea a producció",
  "Descubre cómo convertimos procesos, datos e integraciones en plataformas B2B listas para operar.": "Descobreix com convertim processos, dades i integracions en plataformes B2B llestes per operar.",
  "Aplicaciones web, paneles internos, portales y backends robustos.": "Aplicacions web, panells interns, portals i backends robustos.",
  "Integraciones API": "Integracions API",
  "ERP, CRM, pagos, dispositivos, Supabase y sistemas legacy.": "ERP, CRM, pagaments, dispositius, Supabase i sistemes legacy.",
  Automatización: "Automatització",
  "Flujos, validaciones, alertas y reducción de tareas manuales.": "Fluxos, validacions, alertes i reducció de tasques manuals.",
  "Suite Lion y soluciones listas para adaptar": "Suite Lion i solucions llestes per adaptar",
  "Productos propios que muestran cómo conectamos negocio, UX, datos y operación en una sola plataforma.": "Productes propis que mostren com connectem negoci, UX, dades i operació en una sola plataforma.",
  "Marketplace solidario, pagos, logística y trazabilidad.": "Marketplace solidari, pagaments, logística i traçabilitat.",
  "Gestión laboral, documentos, permisos y control interno.": "Gestió laboral, documents, permisos i control intern.",
  "Cartelería digital, playlists, pantallas y Android.": "Cartelleria digital, playlists, pantalles i Android.",
  "Puntos, campañas, CRM y analítica de recurrencia.": "Punts, campanyes, CRM i analítica de recurrència.",
  "Ver suite completa": "Veure la suite completa",
  "Guías para decidir alcance y prioridad": "Guies per decidir abast i prioritat",
  "Sectores, método y señales técnicas para acotar alcance antes de invertir en desarrollo.": "Sectors, mètode i senyals tècnics per acotar abast abans d’invertir en desenvolupament.",
  "Industria, retail, logística, salud, educación y hospitality.": "Indústria, retail, logística, salut, educació i hospitality.",
  "Contacto inicial, prototipo, construcción y evolución con datos.": "Contacte inicial, prototip, construcció i evolució amb dades.",
  "Stack operativo": "Stack operatiu",
  "Roles, auditoría, analítica, despliegues e integraciones.": "Rols, auditoria, analítica, desplegaments i integracions.",
  "Preparar alcance": "Preparar abast",
  "Automatizar backoffice": "Automatitzar backoffice",
  "Conectar ERP y tienda": "Connectar ERP i botiga",
  "Lanzar SaaS B2B": "Llançar SaaS B2B",
  "Digitalizar pantallas": "Digitalitzar pantalles",
  "Medir operaciones": "Mesurar operacions",
  "Software industrial": "Programari industrial",
  "Aplicaciones web": "Aplicacions web",
  "Producto SaaS": "Producte SaaS",
  "Analítica operativa": "Analítica operativa",
  Marketplaces: "Marketplaces",
  "Paneles internos": "Panells interns",
  "menos ruido": "menys soroll",
  "más control": "més control",
  "mejor adopción": "millor adopció",
  "¿Trabajáis solo productos propios?": "Treballeu només productes propis?",
  "¿Podemos empezar si el alcance no está cerrado?": "Podem començar si l’abast no està tancat?",
  "¿Qué pasa si ya tenemos software interno?": "Què passa si ja tenim programari intern?"
});

Object.assign(languageCopy.en, {
  "Ej. Ana García": "E.g. Ana Garcia",
  "Ej. IberFactory": "E.g. IberFactory",
  "Dirección, operaciones, IT, marketing...": "Management, operations, IT, marketing...",
  "Servicios profesionales": "Professional services",
  Salud: "Healthcare",
  "Tamaño de empresa": "Company size",
  "Número de empleados": "Number of employees",
  "Más de 1000": "More than 1000",
  "Tipo de proyecto": "Project type",
  "Automatización interna": "Internal automation",
  "Integración con sistemas": "Systems integration",
  "Portal web o app": "Web portal or app",
  "Modernización de sistema": "System modernization",
  "Objetivo principal": "Main objective",
  "Ej. Reducir tareas manuales, lanzar un SaaS, conectar ERP y tienda, controlar operaciones multi-sede...": "E.g. reduce manual tasks, launch a SaaS, connect ERP and store, control multi-site operations...",
  "Situación actual": "Current situation",
  "Describe si usáis Excel, ERP, CRM, software propio, procesos manuales o una plataforma existente.": "Describe whether you use Excel, ERP, CRM, proprietary software, manual processes or an existing platform.",
  "Integraciones necesarias": "Required integrations",
  "ERP, CRM, pagos...": "ERP, CRM, payments...",
  "API externa": "External API",
  "Dispositivos/IoT": "Devices/IoT",
  "No lo sé todavía": "I don't know yet",
  Plataformas: "Platforms",
  "Web, móvil, panel interno...": "Web, mobile, internal panel...",
  "Web responsive": "Responsive web",
  "Panel administrativo": "Admin panel",
  "Pantallas digitales": "Digital screens",
  "Portal cliente": "Client portal",
  "Usuarios previstos": "Expected users",
  "Volumen aproximado": "Approximate volume",
  "Menos de 50": "Fewer than 50",
  "Más de 5000": "More than 5000",
  "No definido": "Not defined",
  "Cuándo debe empezar": "When it should start",
  Urgente: "Urgent",
  "Este mes": "This month",
  "Este trimestre": "This quarter",
  Exploratorio: "Exploratory",
  "Rango orientativo": "Indicative range",
  "Menos de 5.000 €": "Less than €5,000",
  "Necesito orientación": "I need guidance",
  "Selecciona un plazo.": "Select a timeline.",
  "Plazo esperado": "Expected timeline",
  "Tengo briefing, RFP o documentación técnica": "I have a briefing, RFP or technical documentation",
  "Añade cualquier detalle importante.": "Add any important detail.",
  "Restricciones, sistemas existentes, fechas críticas, responsables, enlaces o cualquier contexto útil.": "Constraints, existing systems, critical dates, owners, links or any useful context.",
  "Acepta el contacto para enviar la solicitud.": "Accept contact to send the request.",
  "Acepto que Lion Informatics contacte conmigo para valorar esta solicitud.": "I agree that Lion Informatics may contact me to assess this request.",
  "Quién eres y cómo podemos contactar.": "Who you are and how we can contact you.",
  "Qué tipo de solución necesita la empresa.": "What type of solution the company needs.",
  "Sistemas, plataformas y volumen operativo.": "Systems, platforms and operational volume.",
  "Prioridad, presupuesto, plazo y cierre.": "Priority, budget, timeline and final details.",
  "Solicitud enviada. Revisaremos el proyecto y te contactaremos.": "Request sent. We will review the project and contact you.",
  "Solicitud enviada por email. Revisaremos el proyecto y te contactaremos.": "Request sent by email. We will review the project and contact you.",
  "Solicitud preparada por email. Supabase aún no está configurado.": "Request prepared by email. Supabase is not configured yet.",
  "No se pudo enviar la solicitud. Inténtalo de nuevo o escribe por email.": "The request could not be sent. Try again or write by email.",
  "Hola, soy el asistente de Lion Informatics. Puedo resolver dudas sobre servicios, productos y ayudarte a preparar una solicitud de proyecto.": "Hi, I am the Lion Informatics assistant. I can answer questions about services, products and help you prepare a project request.",
  "Puedo ayudarte con proyectos, servicios y productos de Lion Informatics. ¿Qué necesitas?": "I can help with Lion Informatics projects, services and products. What do you need?",
  "Ahora mismo no puedo responder con IA. Puedes escribir a info@lioninformatics.com o usar el formulario de contacto.": "I cannot answer with AI right now. You can write to info@lioninformatics.com or use the contact form.",
  "Listo. He preparado la solicitud para que el equipo pueda revisar el proyecto y contactar contigo.": "Done. I prepared the request so the team can review the project and contact you.",
  "No se pudo enviar la solicitud desde el chat.": "The request could not be sent from the chat.",
  "No he podido enviar los datos. Puedes intentarlo de nuevo o usar el formulario de contacto de la página.": "I could not send the data. You can try again or use the page contact form.",
  "Pago": "Payment",
  "Entrega": "Delivery",
  "ONG": "NGO",
  "Donante": "Donor",
  "Campaña activa": "Active campaign",
  "Pago verificado": "Verified payment",
  asistencia: "attendance",
  "Turno mañana": "Morning shift",
  "Fichaje OK": "Clock-in OK",
  Documento: "Document",
  Firmado: "Signed",
  "Horas extra": "Overtime",
  Validar: "Validate",
  "Menú Planta 02": "Floor 02 menu",
  "Online · 8 pantallas": "Online · 8 screens",
  "Tarjeta digital": "Digital card",
  "Resumen de Lion Informatics": "Lion Informatics overview",
  "Capacidades principales": "Main capabilities",
  "Lion Informatics inicio": "Lion Informatics home"
});

Object.assign(languageCopy.en, {
  Nombre: "Name",
  Cargo: "Role",
  Tamaño: "Size",
  Objetivo: "Objective",
  Integraciones: "Integrations",
  Presupuesto: "Budget",
  Plazo: "Timeline",
  "Tiene briefing/RFP": "Has briefing/RFP",
  Sí: "Yes",
  No: "No",
  Notas: "Notes",
  "No indicado": "Not provided"
});

Object.assign(languageCopy.de, {
  "Nos interesan los sistemas donde importan los estados, los permisos, la trazabilidad, la adopción del equipo y la conexión con lo que ya existe en la empresa.": "Uns interessieren Systeme, bei denen Status, Berechtigungen, Rückverfolgbarkeit, Teamakzeptanz und die Verbindung zu bestehenden Unternehmenssystemen wichtig sind.",
  "Estos productos muestran el tipo de sistemas que desarrollamos: negocio real, permisos, datos, operación, diseño y escalabilidad trabajando juntos.": "Diese Produkte zeigen die Art von Systemen, die wir entwickeln: reales Geschäft, Berechtigungen, Daten, Betrieb, Design und Skalierbarkeit im Zusammenspiel.",
  "La pantalla es solo la parte visible. Debajo hay modelos de datos, permisos, integraciones, colas, auditoría, analítica y despliegues que sostienen el negocio.": "Der Bildschirm ist nur der sichtbare Teil. Darunter liegen Datenmodelle, Berechtigungen, Integrationen, Queues, Audit, Analytik und Deployments, die das Geschäft tragen.",
  "Trabajamos con procesos de venta, planta, oficina, campo, atención al cliente y dirección. El objetivo es que la tecnología elimine fricción, no que añada otra capa de ruido.": "Wir arbeiten mit Vertriebs-, Werks-, Büro-, Außendienst-, Kundenservice- und Managementprozessen. Technologie soll Reibung entfernen, nicht eine weitere Lärmschicht hinzufügen.",
  "Cada fase reduce riesgo: entendemos el negocio, validamos el flujo, construimos con calidad y evolucionamos con datos reales.": "Jede Phase reduziert Risiko: Wir verstehen das Geschäft, validieren den Ablauf, bauen mit Qualität und entwickeln anhand realer Daten weiter.",
  "El primer paso es un contacto ordenado. Responde estas preguntas y tendremos el contexto necesario para valorar alcance, prioridad, integraciones, riesgos y siguiente reunión.": "Der erste Schritt ist ein strukturierter Kontakt. Beantworten Sie diese Fragen, damit wir Umfang, Priorität, Integrationen, Risiken und das nächste Gespräch bewerten können.",
  "España · remoto y presencial según proyecto": "Spanien · remote und vor Ort je nach Projekt",
  "Datos usados solo para valorar la solicitud": "Daten werden nur zur Bewertung der Anfrage verwendet",
  "Resumen de Lion Informatics": "Lion Informatics Überblick",
  "Capacidades principales": "Hauptfähigkeiten",
  "Lion Informatics inicio": "Lion Informatics Startseite",
  "Servicios, productos y proyectos": "Dienstleistungen, Produkte und Projekte",
  "Configurar posición del chat": "Chatposition konfigurieren",
  "Cerrar chat": "Chat schließen",
  "Posición del chat": "Chatposition",
  "¿Quieres enviar estos datos para que Lion Informatics te contacte?": "Möchten Sie diese Daten senden, damit Lion Informatics Sie kontaktieren kann?",
  "Mensaje para Lion AI": "Nachricht an Lion AI",
  "Pregunta sobre Lion Informatics...": "Fragen Sie nach Lion Informatics...",
  "Enviar mensaje": "Nachricht senden",
  "Cerrar chat con IA": "KI-Chat schließen",
  "Abrir chat con IA": "KI-Chat öffnen",
  "Ej. Ana García": "z. B. Ana García",
  "Ej. IberFactory": "z. B. IberFactory",
  "Indica tu nombre.": "Geben Sie Ihren Namen ein.",
  "Indica la empresa.": "Geben Sie das Unternehmen ein.",
  "Indica un email.": "Geben Sie eine E-Mail ein.",
  "Indica un email válido.": "Geben Sie eine gültige E-Mail ein.",
  Teléfono: "Telefon",
  "Cargo o responsabilidad": "Rolle oder Verantwortung",
  "Dirección, operaciones, IT, marketing...": "Geschäftsführung, Betrieb, IT, Marketing...",
  "Selecciona un sector.": "Wählen Sie eine Branche.",
  "Selecciona el sector": "Branche auswählen",
  "Servicios profesionales": "Professionelle Dienstleistungen",
  Salud: "Gesundheit",
  Otro: "Andere",
  "Tamaño de empresa": "Unternehmensgröße",
  "Número de empleados": "Anzahl der Mitarbeitenden",
  "Más de 1000": "Mehr als 1000",
  "Selecciona al menos una opción.": "Wählen Sie mindestens eine Option.",
  "Automatización interna": "Interne Automatisierung",
  "Integración con sistemas": "Systemintegration",
  "Portal web o app": "Webportal oder App",
  "Modernización de sistema": "Systemmodernisierung",
  "E-commerce o marketplace": "E-Commerce oder Marketplace",
  "Analítica y reporting": "Analytik und Reporting",
  "Objetivo principal": "Hauptziel",
  "Resume el objetivo del proyecto.": "Fassen Sie das Projektziel zusammen.",
  "Ej. Reducir tareas manuales, lanzar un SaaS, conectar ERP y tienda, controlar operaciones multi-sede...": "z. B. manuelle Aufgaben reduzieren, ein SaaS starten, ERP und Shop verbinden, Multi-Standort-Abläufe steuern...",
  "Situación actual": "Aktuelle Situation",
  "Describe si usáis Excel, ERP, CRM, software propio, procesos manuales o una plataforma existente.": "Beschreiben Sie, ob Sie Excel, ERP, CRM, eigene Software, manuelle Prozesse oder eine bestehende Plattform nutzen.",
  "Integraciones necesarias": "Benötigte Integrationen",
  "ERP, CRM, pagos...": "ERP, CRM, Zahlungen...",
  "API externa": "Externe API",
  "Dispositivos/IoT": "Geräte/IoT",
  "No lo sé todavía": "Ich weiß es noch nicht",
  Plataformas: "Plattformen",
  "Web, móvil, panel interno...": "Web, mobil, internes Panel...",
  "Web responsive": "Responsive Web",
  "Panel administrativo": "Admin-Panel",
  "Pantallas digitales": "Digitale Bildschirme",
  "Portal cliente": "Kundenportal",
  "Usuarios previstos": "Erwartete Nutzer",
  "Volumen aproximado": "Ungefähres Volumen",
  "Menos de 50": "Weniger als 50",
  "Más de 5000": "Mehr als 5000",
  "No definido": "Nicht definiert",
  "Cuándo debe empezar": "Wann es starten soll",
  Urgente: "Dringend",
  "Este mes": "Diesen Monat",
  "Este trimestre": "Dieses Quartal",
  Exploratorio: "Explorativ",
  "Rango orientativo": "Orientierungsrahmen",
  "Menos de 5.000 €": "Unter 5.000 €",
  "Necesito orientación": "Ich brauche Beratung",
  "Selecciona un plazo.": "Wählen Sie einen Zeitraum.",
  "Plazo esperado": "Erwarteter Zeitraum",
  "Tengo briefing, RFP o documentación técnica": "Ich habe ein Briefing, RFP oder technische Dokumentation",
  "Añade cualquier detalle importante.": "Fügen Sie wichtige Details hinzu.",
  "Restricciones, sistemas existentes, fechas críticas, responsables, enlaces o cualquier contexto útil.": "Einschränkungen, bestehende Systeme, kritische Termine, Verantwortliche, Links oder anderer Kontext.",
  "Acepta el contacto para enviar la solicitud.": "Akzeptieren Sie die Kontaktaufnahme, um die Anfrage zu senden.",
  "Acepto que Lion Informatics contacte conmigo para valorar esta solicitud.": "Ich stimme zu, dass Lion Informatics mich zur Bewertung dieser Anfrage kontaktiert.",
  "Quién eres y cómo podemos contactar.": "Wer Sie sind und wie wir Sie kontaktieren können.",
  "Qué tipo de solución necesita la empresa.": "Welche Art von Lösung das Unternehmen benötigt.",
  "Sistemas, plataformas y volumen operativo.": "Systeme, Plattformen und operatives Volumen.",
  "Prioridad, presupuesto, plazo y cierre.": "Priorität, Budget, Zeitplan und Abschluss.",
  Atrás: "Zurück",
  Continuar: "Weiter",
  "Enviar solicitud": "Anfrage senden",
  Pago: "Zahlung",
  Entrega: "Lieferung",
  ONG: "NGO",
  Donante: "Spender",
  "Campaña activa": "Aktive Kampagne",
  "Pago verificado": "Verifizierte Zahlung",
  asistencia: "Anwesenheit",
  "Turno mañana": "Frühschicht",
  "Fichaje OK": "Zeiterfassung OK",
  Documento: "Dokument",
  Firmado: "Unterschrieben",
  "Horas extra": "Überstunden",
  Validar: "Validieren",
  "Menú Planta 02": "Menü Etage 02",
  "Online · 8 pantallas": "Online · 8 Bildschirme",
  "Tarjeta digital": "Digitale Karte"
});

Object.assign(languageCopy.de, {
  Nombre: "Name",
  Cargo: "Rolle",
  Tamaño: "Größe",
  Objetivo: "Ziel",
  Integraciones: "Integrationen",
  Presupuesto: "Budget",
  Plazo: "Zeitraum",
  "Tiene briefing/RFP": "Hat Briefing/RFP",
  Sí: "Ja",
  No: "Nein",
  Notas: "Notizen",
  "No indicado": "Nicht angegeben"
});

Object.assign(languageCopy.fr, {
  "Nos interesan los sistemas donde importan los estados, los permisos, la trazabilidad, la adopción del equipo y la conexión con lo que ya existe en la empresa.": "Nous nous intéressons aux systèmes où les statuts, permissions, traçabilité, adoption par l’équipe et connexion à l’existant comptent vraiment.",
  "Estos productos muestran el tipo de sistemas que desarrollamos: negocio real, permisos, datos, operación, diseño y escalabilidad trabajando juntos.": "Ces produits montrent le type de systèmes que nous développons : métier réel, permissions, données, opérations, design et scalabilité ensemble.",
  "La pantalla es solo la parte visible. Debajo hay modelos de datos, permisos, integraciones, colas, auditoría, analítica y despliegues que sostienen el negocio.": "L’écran n’est que la partie visible. En dessous se trouvent modèles de données, permissions, intégrations, files, audit, analytique et déploiements.",
  "Trabajamos con procesos de venta, planta, oficina, campo, atención al cliente y dirección. El objetivo es que la tecnología elimine fricción, no que añada otra capa de ruido.": "Nous travaillons avec des processus de vente, usine, bureau, terrain, service client et direction. L’objectif est que la technologie réduise la friction.",
  "Cada fase reduce riesgo: entendemos el negocio, validamos el flujo, construimos con calidad y evolucionamos con datos reales.": "Chaque phase réduit le risque : comprendre le métier, valider le flux, construire avec qualité et évoluer avec des données réelles.",
  "El primer paso es un contacto ordenado. Responde estas preguntas y tendremos el contexto necesario para valorar alcance, prioridad, integraciones, riesgos y siguiente reunión.": "La première étape est un contact structuré. Répondez à ces questions pour évaluer périmètre, priorité, intégrations, risques et prochain rendez-vous.",
  "España · remoto y presencial según proyecto": "Espagne · à distance et sur site selon le projet",
  "Datos usados solo para valorar la solicitud": "Données utilisées uniquement pour évaluer la demande",
  "Resumen de Lion Informatics": "Aperçu de Lion Informatics",
  "Capacidades principales": "Capacités principales",
  "Lion Informatics inicio": "Accueil Lion Informatics",
  "Servicios, productos y proyectos": "Services, produits et projets",
  "Configurar posición del chat": "Configurer la position du chat",
  "Cerrar chat": "Fermer le chat",
  "Posición del chat": "Position du chat",
  "¿Quieres enviar estos datos para que Lion Informatics te contacte?": "Souhaitez-vous envoyer ces données afin que Lion Informatics vous contacte ?",
  "Mensaje para Lion AI": "Message pour Lion AI",
  "Pregunta sobre Lion Informatics...": "Posez une question sur Lion Informatics...",
  "Enviar mensaje": "Envoyer le message",
  "Cerrar chat con IA": "Fermer le chat IA",
  "Abrir chat con IA": "Ouvrir le chat IA",
  "Ej. Ana García": "Ex. Ana García",
  "Ej. IberFactory": "Ex. IberFactory",
  "Indica tu nombre.": "Indiquez votre nom.",
  "Indica la empresa.": "Indiquez l’entreprise.",
  "Indica un email.": "Indiquez un email.",
  "Indica un email válido.": "Indiquez un email valide.",
  "Cargo o responsabilidad": "Poste ou responsabilité",
  "Dirección, operaciones, IT, marketing...": "Direction, opérations, IT, marketing...",
  "Selecciona un sector.": "Sélectionnez un secteur.",
  "Selecciona el sector": "Sélectionnez le secteur",
  "Servicios profesionales": "Services professionnels",
  Salud: "Santé",
  Otro: "Autre",
  "Tamaño de empresa": "Taille de l’entreprise",
  "Número de empleados": "Nombre d’employés",
  "Más de 1000": "Plus de 1000",
  "Selecciona al menos una opción.": "Sélectionnez au moins une option.",
  "Automatización interna": "Automatisation interne",
  "Integración con sistemas": "Intégration avec systèmes",
  "Portal web o app": "Portail web ou app",
  "Modernización de sistema": "Modernisation de système",
  "E-commerce o marketplace": "E-commerce ou marketplace",
  "Analítica y reporting": "Analytique et reporting",
  "Objetivo principal": "Objectif principal",
  "Resume el objetivo del proyecto.": "Résumez l’objectif du projet.",
  "Ej. Reducir tareas manuales, lanzar un SaaS, conectar ERP y tienda, controlar operaciones multi-sede...": "Ex. réduire les tâches manuelles, lancer un SaaS, connecter ERP et boutique, contrôler des opérations multi-sites...",
  "Describe si usáis Excel, ERP, CRM, software propio, procesos manuales o una plataforma existente.": "Décrivez si vous utilisez Excel, ERP, CRM, logiciel propre, processus manuels ou une plateforme existante.",
  "ERP, CRM, pagos...": "ERP, CRM, paiements...",
  "API externa": "API externe",
  "Dispositivos/IoT": "Appareils/IoT",
  "No lo sé todavía": "Je ne sais pas encore",
  "Web, móvil, panel interno...": "Web, mobile, panneau interne...",
  "Web responsive": "Web responsive",
  "Panel administrativo": "Panneau administratif",
  "Pantallas digitales": "Écrans numériques",
  "Portal cliente": "Portail client",
  "Usuarios previstos": "Utilisateurs prévus",
  "Volumen aproximado": "Volume approximatif",
  "Menos de 50": "Moins de 50",
  "Más de 5000": "Plus de 5000",
  "No definido": "Non défini",
  "Cuándo debe empezar": "Quand cela doit commencer",
  Urgente: "Urgent",
  "Este mes": "Ce mois-ci",
  "Este trimestre": "Ce trimestre",
  Exploratorio: "Exploratoire",
  "Rango orientativo": "Fourchette indicative",
  "Menos de 5.000 €": "Moins de 5 000 €",
  "Necesito orientación": "J’ai besoin d’orientation",
  "Selecciona un plazo.": "Sélectionnez un délai.",
  "Plazo esperado": "Délai attendu",
  "Tengo briefing, RFP o documentación técnica": "J’ai un brief, RFP ou une documentation technique",
  "Añade cualquier detalle importante.": "Ajoutez tout détail important.",
  "Restricciones, sistemas existentes, fechas críticas, responsables, enlaces o cualquier contexto útil.": "Contraintes, systèmes existants, dates critiques, responsables, liens ou tout contexte utile.",
  "Acepta el contacto para enviar la solicitud.": "Acceptez le contact pour envoyer la demande.",
  "Acepto que Lion Informatics contacte conmigo para valorar esta solicitud.": "J’accepte que Lion Informatics me contacte pour évaluer cette demande.",
  "Quién eres y cómo podemos contactar.": "Qui vous êtes et comment nous contacter.",
  "Qué tipo de solución necesita la empresa.": "Quel type de solution l’entreprise nécessite.",
  "Sistemas, plataformas y volumen operativo.": "Systèmes, plateformes et volume opérationnel.",
  "Prioridad, presupuesto, plazo y cierre.": "Priorité, budget, délai et clôture.",
  Pago: "Paiement",
  Entrega: "Livraison",
  ONG: "ONG",
  Donante: "Donateur",
  "Campaña activa": "Campagne active",
  "Pago verificado": "Paiement vérifié",
  asistencia: "présence",
  "Turno mañana": "Équipe du matin",
  "Fichaje OK": "Pointage OK",
  Documento: "Document",
  Firmado: "Signé",
  "Horas extra": "Heures sup.",
  Validar: "Valider",
  "Menú Planta 02": "Menu étage 02",
  "Online · 8 pantallas": "En ligne · 8 écrans",
  "Tarjeta digital": "Carte digitale"
});

Object.assign(languageCopy.fr, {
  Nombre: "Nom",
  Cargo: "Poste",
  Tamaño: "Taille",
  Objetivo: "Objectif",
  Integraciones: "Intégrations",
  Presupuesto: "Budget",
  Plazo: "Délai",
  "Tiene briefing/RFP": "A un brief/RFP",
  Sí: "Oui",
  No: "Non",
  Notas: "Notes",
  "No indicado": "Non indiqué"
});

Object.assign(languageCopy.ca, {
  "Nos interesan los sistemas donde importan los estados, los permisos, la trazabilidad, la adopción del equipo y la conexión con lo que ya existe en la empresa.": "Ens interessen els sistemes on importen els estats, permisos, traçabilitat, adopció de l’equip i connexió amb el que ja existeix.",
  "Estos productos muestran el tipo de sistemas que desarrollamos: negocio real, permisos, datos, operación, diseño y escalabilidad trabajando juntos.": "Aquests productes mostren el tipus de sistemes que desenvolupem: negoci real, permisos, dades, operació, disseny i escalabilitat junts.",
  "La pantalla es solo la parte visible. Debajo hay modelos de datos, permisos, integraciones, colas, auditoría, analítica y despliegues que sostienen el negocio.": "La pantalla és només la part visible. A sota hi ha models de dades, permisos, integracions, cues, auditoria, analítica i desplegaments.",
  "Trabajamos con procesos de venta, planta, oficina, campo, atención al cliente y dirección. El objetivo es que la tecnología elimine fricción, no que añada otra capa de ruido.": "Treballem amb processos de venda, planta, oficina, camp, atenció al client i direcció. L’objectiu és eliminar fricció.",
  "Cada fase reduce riesgo: entendemos el negocio, validamos el flujo, construimos con calidad y evolucionamos con datos reales.": "Cada fase redueix risc: entenem el negoci, validem el flux, construïm amb qualitat i evolucionem amb dades reals.",
  "El primer paso es un contacto ordenado. Responde estas preguntas y tendremos el contexto necesario para valorar alcance, prioridad, integraciones, riesgos y siguiente reunión.": "El primer pas és un contacte ordenat. Respon aquestes preguntes i tindrem context per valorar abast, prioritat, integracions, riscos i propera reunió.",
  "España · remoto y presencial según proyecto": "Espanya · remot i presencial segons projecte",
  "Datos usados solo para valorar la solicitud": "Dades usades només per valorar la sol·licitud",
  "Resumen de Lion Informatics": "Resum de Lion Informatics",
  "Capacidades principales": "Capacitats principals",
  "Lion Informatics inicio": "Inici Lion Informatics",
  "Servicios, productos y proyectos": "Serveis, productes i projectes",
  "Configurar posición del chat": "Configurar posició del xat",
  "Cerrar chat": "Tancar xat",
  "Posición del chat": "Posició del xat",
  "¿Quieres enviar estos datos para que Lion Informatics te contacte?": "Vols enviar aquestes dades perquè Lion Informatics et contacti?",
  "Mensaje para Lion AI": "Missatge per a Lion AI",
  "Pregunta sobre Lion Informatics...": "Pregunta sobre Lion Informatics...",
  "Enviar mensaje": "Enviar missatge",
  "Cerrar chat con IA": "Tancar xat amb IA",
  "Abrir chat con IA": "Obrir xat amb IA",
  "Ej. Ana García": "Ex. Ana García",
  "Ej. IberFactory": "Ex. IberFactory",
  "Indica tu nombre.": "Indica el teu nom.",
  "Indica la empresa.": "Indica l’empresa.",
  "Indica un email.": "Indica un email.",
  "Indica un email válido.": "Indica un email vàlid.",
  "Cargo o responsabilidad": "Càrrec o responsabilitat",
  "Dirección, operaciones, IT, marketing...": "Direcció, operacions, IT, màrqueting...",
  "Selecciona un sector.": "Selecciona un sector.",
  "Selecciona el sector": "Selecciona el sector",
  "Servicios profesionales": "Serveis professionals",
  Salud: "Salut",
  Otro: "Altres",
  "Tamaño de empresa": "Mida de l’empresa",
  "Número de empleados": "Nombre d’empleats",
  "Más de 1000": "Més de 1000",
  "Selecciona al menos una opción.": "Selecciona almenys una opció.",
  "Automatización interna": "Automatització interna",
  "Integración con sistemas": "Integració amb sistemes",
  "Portal web o app": "Portal web o app",
  "Modernización de sistema": "Modernització de sistema",
  "E-commerce o marketplace": "E-commerce o marketplace",
  "Analítica y reporting": "Analítica i reporting",
  "Objetivo principal": "Objectiu principal",
  "Resume el objetivo del proyecto.": "Resumeix l’objectiu del projecte.",
  "Ej. Reducir tareas manuales, lanzar un SaaS, conectar ERP y tienda, controlar operaciones multi-sede...": "Ex. reduir tasques manuals, llançar un SaaS, connectar ERP i botiga, controlar operacions multi-seu...",
  "Describe si usáis Excel, ERP, CRM, software propio, procesos manuales o una plataforma existente.": "Descriu si feu servir Excel, ERP, CRM, programari propi, processos manuals o una plataforma existent.",
  "ERP, CRM, pagos...": "ERP, CRM, pagaments...",
  "API externa": "API externa",
  "Dispositivos/IoT": "Dispositius/IoT",
  "No lo sé todavía": "Encara no ho sé",
  "Web, móvil, panel interno...": "Web, mòbil, panell intern...",
  "Web responsive": "Web responsive",
  "Panel administrativo": "Panell administratiu",
  "Pantallas digitales": "Pantalles digitals",
  "Portal cliente": "Portal client",
  "Usuarios previstos": "Usuaris previstos",
  "Volumen aproximado": "Volum aproximat",
  "Menos de 50": "Menys de 50",
  "Más de 5000": "Més de 5000",
  "No definido": "No definit",
  "Cuándo debe empezar": "Quan ha de començar",
  Urgente: "Urgent",
  "Este mes": "Aquest mes",
  "Este trimestre": "Aquest trimestre",
  Exploratorio: "Exploratori",
  "Rango orientativo": "Rang orientatiu",
  "Menos de 5.000 €": "Menys de 5.000 €",
  "Necesito orientación": "Necessito orientació",
  "Selecciona un plazo.": "Selecciona un termini.",
  "Plazo esperado": "Termini esperat",
  "Tengo briefing, RFP o documentación técnica": "Tinc briefing, RFP o documentació tècnica",
  "Añade cualquier detalle importante.": "Afegeix qualsevol detall important.",
  "Restricciones, sistemas existentes, fechas críticas, responsables, enlaces o cualquier contexto útil.": "Restriccions, sistemes existents, dates crítiques, responsables, enllaços o qualsevol context útil.",
  "Acepta el contacto para enviar la solicitud.": "Accepta el contacte per enviar la sol·licitud.",
  "Acepto que Lion Informatics contacte conmigo para valorar esta solicitud.": "Accepto que Lion Informatics contacti amb mi per valorar aquesta sol·licitud.",
  "Quién eres y cómo podemos contactar.": "Qui ets i com et podem contactar.",
  "Qué tipo de solución necesita la empresa.": "Quin tipus de solució necessita l’empresa.",
  "Sistemas, plataformas y volumen operativo.": "Sistemes, plataformes i volum operatiu.",
  "Prioridad, presupuesto, plazo y cierre.": "Prioritat, pressupost, termini i tancament.",
  Pago: "Pagament",
  Entrega: "Entrega",
  ONG: "ONG",
  Donante: "Donant",
  "Campaña activa": "Campanya activa",
  "Pago verificado": "Pagament verificat",
  asistencia: "assistència",
  "Turno mañana": "Torn de matí",
  "Fichaje OK": "Fitxatge OK",
  Documento: "Document",
  Firmado: "Signat",
  "Horas extra": "Hores extra",
  Validar: "Validar",
  "Menú Planta 02": "Menú planta 02",
  "Online · 8 pantallas": "Online · 8 pantalles",
  "Tarjeta digital": "Targeta digital"
});

Object.assign(languageCopy.ca, {
  Nombre: "Nom",
  Cargo: "Càrrec",
  Tamaño: "Mida",
  Objetivo: "Objectiu",
  Integraciones: "Integracions",
  Presupuesto: "Pressupost",
  Plazo: "Termini",
  "Tiene briefing/RFP": "Té briefing/RFP",
  Sí: "Sí",
  No: "No",
  Notas: "Notes",
  "No indicado": "No indicat"
});

const aiChatPositions: { value: AiChatPosition; label: string }[] = [
  { value: "bottom-left", label: "Abajo izquierda" },
  { value: "bottom-right", label: "Abajo derecha" },
  { value: "top-left", label: "Arriba izquierda" },
  { value: "top-right", label: "Arriba derecha" }
];

type NavGroup = {
  label: string;
  title: string;
  description: string;
  items: {
    href: string;
    title: string;
    text: string;
    icon: ReactNode;
  }[];
  footer: {
    href: string;
    label: string;
  };
};

const navGroups: NavGroup[] = [
  {
    label: "Empezar",
    title: "Software empresarial, de la idea a producción",
    description:
      "Descubre cómo convertimos procesos, datos e integraciones en plataformas B2B listas para operar.",
    items: [
      {
        href: "#capacidades",
        title: "Software a medida",
        text: "Aplicaciones web, paneles internos, portales y backends robustos.",
        icon: <CodeOutlined />
      },
      {
        href: "#capacidades",
        title: "Integraciones API",
        text: "ERP, CRM, pagos, dispositivos, Supabase y sistemas legacy.",
        icon: <ApiOutlined />
      },
      {
        href: "#proceso",
        title: "Automatización",
        text: "Flujos, validaciones, alertas y reducción de tareas manuales.",
        icon: <ThunderboltOutlined />
      }
    ],
    footer: {
      href: "#contacto",
      label: "Contactar"
    }
  },
  {
    label: "Productos",
    title: "Suite Lion y soluciones listas para adaptar",
    description:
      "Productos propios que muestran cómo conectamos negocio, UX, datos y operación en una sola plataforma.",
    items: [
      {
        href: "#givesmile",
        title: "GiveSmile",
        text: "Marketplace solidario, pagos, logística y trazabilidad.",
        icon: <ShopOutlined />
      },
      {
        href: "#lioncore",
        title: "LionCore",
        text: "Gestión laboral, documentos, permisos y control interno.",
        icon: <DashboardOutlined />
      },
      {
        href: "#lionsignage",
        title: "LionSignage",
        text: "Cartelería digital, playlists, pantallas y Android.",
        icon: <MonitorOutlined />
      },
      {
        href: "#lionloyalty",
        title: "LionLoyalty",
        text: "Puntos, campañas, CRM y analítica de recurrencia.",
        icon: <LineChartOutlined />
      }
    ],
    footer: {
      href: "#productos",
      label: "Ver suite completa"
    }
  },
  {
    label: "Recursos",
    title: "Guías para decidir alcance y prioridad",
    description:
      "Sectores, método y señales técnicas para acotar alcance antes de invertir en desarrollo.",
    items: [
      {
        href: "#sectores",
        title: "Sectores",
        text: "Industria, retail, logística, salud, educación y hospitality.",
        icon: <BranchesOutlined />
      },
      {
        href: "#proceso",
        title: "Método",
        text: "Contacto inicial, prototipo, construcción y evolución con datos.",
        icon: <FileSearchOutlined />
      },
      {
        href: "#stack",
        title: "Stack operativo",
        text: "Roles, auditoría, analítica, despliegues e integraciones.",
        icon: <CloudServerOutlined />
      }
    ],
    footer: {
      href: "#contacto",
      label: "Preparar alcance"
    }
  }
];

const quickLinks = [
  { href: "#sectores", label: "Sectores" },
  { href: "#capacidades", label: "Capacidades" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" }
];

const heroPrompts = [
  "Automatizar backoffice",
  "Conectar ERP y tienda",
  "Lanzar SaaS B2B",
  "Digitalizar pantallas",
  "Medir operaciones"
];

const tickerItems = [
  "Software industrial",
  "Integraciones API",
  "Aplicaciones web",
  "Automatización",
  "Producto SaaS",
  "Analítica operativa",
  "Marketplaces",
  "Paneles internos"
];

const products: Product[] = [
  {
    name: "GiveSmile",
    slug: "givesmile",
    subtitle: "Marketplace solidario y operaciones de donación",
    description:
      "Flujos de donación, marketplace, pagos, logística y trazabilidad para organizaciones que necesitan confianza desde el primer clic.",
    accent: "#0071e3",
    icon: <ShopOutlined />,
    tags: ["Pagos", "Logística", "Impacto"],
    metric: "4 capas",
    metricLabel: "de control operativo",
    useCases: ["Campañas", "Stock reservado", "Entrega coordinada"]
  },
  {
    name: "LionCore",
    slug: "lioncore",
    subtitle: "Núcleo de gestión para equipos y procesos",
    description:
      "Control horario, documentos, asistencia, permisos y paneles de gestión para compañías que necesitan orden sin fricción.",
    accent: "#2997ff",
    icon: <DashboardOutlined />,
    tags: ["RRHH", "Control", "Compliance"],
    metric: "360°",
    metricLabel: "del ciclo laboral",
    useCases: ["Turnos", "Documentos", "Permisos"]
  },
  {
    name: "LionSignage",
    slug: "lionsignage",
    subtitle: "Cartelería digital con sincronización inteligente",
    description:
      "Gestión de pantallas, playlists, contenido offline y dispositivos Android para retail, industria, hospitality y comunicación interna.",
    accent: "#5e5ce6",
    icon: <AppstoreOutlined />,
    tags: ["Displays", "Offline", "Android"],
    metric: "24/7",
    metricLabel: "emisión controlada",
    useCases: ["Playlists", "Pantallas", "Offline"]
  },
  {
    name: "LionLoyalty",
    slug: "lionloyalty",
    subtitle: "Fidelización, puntos y campañas medibles",
    description:
      "Programas de puntos, tarjetas digitales, campañas segmentadas y analítica para convertir recurrencia en crecimiento medible.",
    accent: "#64d2ff",
    icon: <LineChartOutlined />,
    tags: ["CRM", "Puntos", "Campañas"],
    metric: "+32%",
    metricLabel: "potencial de recurrencia",
    useCases: ["Puntos", "Segmentos", "Campañas"]
  }
];

const sectors = [
  {
    title: "Industria",
    text: "Trazabilidad, paneles de planta, automatización, mantenimientos e integraciones con sistemas existentes.",
    icon: <ToolOutlined />
  },
  {
    title: "Retail y franquicias",
    text: "Operaciones multi-sede, fidelización, cartelería digital, reporting comercial y herramientas para tienda.",
    icon: <ShopOutlined />
  },
  {
    title: "Logística",
    text: "Estados, rutas, incidencias, inventario, documentación y visibilidad para equipos distribuidos.",
    icon: <ApiOutlined />
  },
  {
    title: "Salud y servicios",
    text: "Portales, reservas, procesos internos, control documental y experiencias seguras para usuarios.",
    icon: <SafetyCertificateOutlined />
  },
  {
    title: "Educación",
    text: "Plataformas de gestión, comunicación, analítica, automatización administrativa y entornos privados.",
    icon: <TeamOutlined />
  },
  {
    title: "Hospitality",
    text: "Experiencias digitales, operaciones, pantallas, integraciones y herramientas para equipos presenciales.",
    icon: <RocketOutlined />
  }
];

const capabilities = [
  {
    title: "Arquitectura SaaS",
    text: "Multi-tenant, roles, permisos, facturación, auditoría y despliegues preparados para crecer.",
    icon: <CloudServerOutlined />
  },
  {
    title: "Integraciones API",
    text: "Conectamos ERP, CRM, pasarelas de pago, dispositivos, servicios externos y sistemas legacy.",
    icon: <ApiOutlined />
  },
  {
    title: "Datos y analítica",
    text: "Modelado de datos, KPIs, cuadros de mando, alertas y reporting útil para dirección.",
    icon: <DatabaseOutlined />
  },
  {
    title: "Producto digital",
    text: "Diseño UX, frontend moderno, backends robustos, PWA, móvil y operación continua.",
    icon: <CodeOutlined />
  },
  {
    title: "Seguridad",
    text: "Autenticación, autorización, protección de datos, trazabilidad y buenas prácticas desde el diseño.",
    icon: <SafetyCertificateOutlined />
  },
  {
    title: "Automatización",
    text: "Flujos internos, validaciones, notificaciones, colas de trabajo y reducción de tareas manuales.",
    icon: <ThunderboltOutlined />
  }
];

const processSteps = [
  {
    step: "01",
    title: "Contacto",
    text: "Mapeamos procesos, riesgos, métricas y oportunidades de automatización con foco en retorno.",
    icon: <FileSearchOutlined />
  },
  {
    step: "02",
    title: "Prototipo",
    text: "Convertimos la idea en pantallas, flujos y arquitectura técnica antes de invertir en desarrollo completo.",
    icon: <FundProjectionScreenOutlined />
  },
  {
    step: "03",
    title: "Construcción",
    text: "Desarrollamos por módulos, con entregas revisables, pruebas y control de calidad desde el inicio.",
    icon: <DeploymentUnitOutlined />
  },
  {
    step: "04",
    title: "Evolución",
    text: "Medimos uso real, incorporamos integraciones, optimizamos rendimiento y mantenemos la plataforma viva.",
    icon: <SyncOutlined />
  }
];

const proofPoints = [
  "Next.js, React, APIs y backends escalables",
  "Sistemas preparados para equipos multi-sede",
  "UX orientada a adopción interna y ventas",
  "SEO técnico, rendimiento y analítica desde la base",
  "Producto, ingeniería y operación en un mismo ciclo"
];

const stackItems = [
  {
    title: "Permisos y auditoría",
    text: "Roles, acciones, historial y trazabilidad para operar con confianza.",
    icon: <AuditOutlined />
  },
  {
    title: "Datos conectados",
    text: "Modelos, eventos, cuadros de mando e indicadores accionables.",
    icon: <PieChartOutlined />
  },
  {
    title: "Operación diaria",
    text: "Bandejas, tareas, estados, alertas y flujos de aprobación.",
    icon: <ControlOutlined />
  },
  {
    title: "Infraestructura",
    text: "Despliegues, rendimiento, APIs, backups y crecimiento ordenado.",
    icon: <PartitionOutlined />
  }
];

const outcomes = [
  {
    value: "menos ruido",
    label: "Sistemas diseñados para reducir fricción operativa."
  },
  {
    value: "más control",
    label: "Datos, permisos y trazabilidad disponibles desde el inicio."
  },
  {
    value: "mejor adopción",
    label: "Interfaces pensadas para equipos que las usan todos los días."
  }
];

const faqs = [
  {
    question: "¿Trabajáis solo productos propios?",
    answer:
      "No. Los productos propios muestran experiencia acumulada, pero también construimos software a medida, portales, backends e integraciones específicas."
  },
  {
    question: "¿Podemos empezar si el alcance no está cerrado?",
    answer:
      "Sí. Ese primer contacto existe precisamente para ordenar procesos, riesgos, prioridades, usuarios, integraciones y fases antes de presupuestar desarrollo completo."
  },
  {
    question: "¿Qué pasa si ya tenemos software interno?",
    answer:
      "Podemos integrarlo, modernizarlo por módulos o construir capas nuevas encima de sistemas existentes sin parar la operación."
  }
];

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") return "es";
    const storedLanguage = window.localStorage.getItem("lion-language");
    return isLanguageCode(storedLanguage) ? storedLanguage : detectBrowserLanguage();
  });
  const [messageApi, contextHolder] = message.useMessage();

  const isDark = theme === "dark";
  const t = (text: string) => translate(language, text);

  useEffect(() => {
    const activeLanguage = languages.find((item) => item.code === language);
    document.documentElement.lang = activeLanguage?.htmlLang ?? "es";
    window.localStorage.setItem("lion-language", language);
  }, [language]);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#0071e3",
          colorInfo: "#0071e3",
          colorSuccess: "#34c759",
          colorWarning: "#ff9f0a",
          borderRadius: 8,
          fontFamily:
            'Aptos, "Segoe UI Variable", "Segoe UI", system-ui, sans-serif'
        },
        components: {
          Button: {
            borderRadius: 8,
            controlHeight: 44,
            fontWeight: 750
          },
          Input: {
            borderRadius: 8,
            controlHeight: 44
          },
          Select: {
            borderRadius: 8,
            controlHeight: 44
          },
          Tag: {
            borderRadiusSM: 8
          }
        }
      }}
    >
      {contextHolder}
      <div className="site-shell" data-theme={theme}>
        <header className="site-header">
          <a className="brand" href="#inicio" aria-label={t("Lion Informatics inicio")}>
            <Image
              className="brand-logo brand-logo-desktop"
              src="/Logo/lion/lion-logo-hor.png"
              alt=""
              width={135}
              height={48}
              priority
            />
          </a>

          <nav className="desktop-nav" aria-label={t("Navegación principal")}>
            {navGroups.map((group) => (
              <div className="nav-group" key={group.label}>
                <button className="nav-trigger" type="button">
                  {t(group.label)}
                  <DownOutlined />
                </button>
                <div className="mega-menu">
                  <div className="mega-copy">
                    <span>{t(group.label)}</span>
                    <strong>{t(group.title)}</strong>
                    <p>{t(group.description)}</p>
                    <a href={group.footer.href}>
                      {t(group.footer.label)}
                      <ArrowRightOutlined />
                    </a>
                  </div>
                  <div className="mega-links">
                    {group.items.map((item) => (
                      <a href={item.href} key={item.title}>
                        <span className="mega-icon">{item.icon}</span>
                        <span>
                          <strong>{t(item.title)}</strong>
                          <small>{t(item.text)}</small>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {quickLinks.map((item) => (
              <a className="nav-link" href={item.href} key={item.href}>
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={isDark ? t("Activar modo claro") : t("Activar modo oscuro")}
              aria-pressed={isDark}
              title={isDark ? t("Modo claro") : t("Modo oscuro")}
              onClick={() => setTheme(isDark ? "light" : "dark")}
            >
              {isDark ? <SunOutlined /> : <MoonOutlined />}
              <span>{isDark ? t("Claro") : t("Oscuro")}</span>
            </button>
            <Button
              type="primary"
              href="#contacto"
              icon={<CalendarOutlined />}
              className="header-cta"
            >
              {t("Contactar")}
            </Button>
            <Select
              className="language-select"
              popupClassName="language-select-dropdown"
              aria-label={t("Idioma")}
              value={language}
              onChange={(value: LanguageCode) => setLanguage(value)}
              optionLabelProp="label"
              options={languages.map((item) => ({
                value: item.code,
                label: (
                  <span className="language-option">
                    {item.flagSrc ? (
                      <Image src={item.flagSrc} alt="" width={18} height={12} />
                    ) : (
                      <span className="language-fallback-flag">{item.shortLabel}</span>
                    )}
                    <span>{item.shortLabel}</span>
                  </span>
                )
              }))}
            />
            <button
              className="mobile-toggle"
              type="button"
              aria-label={mobileOpen ? t("Cerrar menú") : t("Abrir menú")}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <CloseOutlined /> : <MenuOutlined />}
            </button>
          </div>
        </header>

        {mobileOpen && (
          <div className="mobile-menu">
            {navGroups.map((group) => (
              <details className="mobile-details" key={group.label} open={group.label === "Empezar"}>
                <summary>
                  {t(group.label)}
                  <DownOutlined />
                </summary>
                <div>
                  {group.items.map((item) => (
                    <a
                      href={item.href}
                      key={item.title}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{item.icon}</span>
                      <strong>{t(item.title)}</strong>
                    </a>
                  ))}
                </div>
              </details>
            ))}
            <Button
              type="primary"
              href="#contacto"
              icon={<MailOutlined />}
              onClick={() => setMobileOpen(false)}
            >
              {t("Contactar")}
            </Button>
          </div>
        )}

        <main id="inicio">
          <section className="hero-section">
            <div className="hero-copy">
              <Tag className="hero-tag">{t("Empresa española de software B2B")}</Tag>
              <div className="hero-mark-wrap">
                <Image
                  className="hero-mark"
                  src="/Logo/lion/icon-512x512.png"
                  alt="Lion Informatics"
                  width={220}
                  height={220}
                  priority
                />
              </div>
              <h1>Lion Informatics</h1>
              <p className="hero-lede">
                {t("Software moderno para empresas: plataformas a medida, productos SaaS, automatización e integraciones diseñadas para operar con claridad desde el primer despliegue.")}
              </p>
              <div className="hero-actions">
                <Button
                  type="primary"
                  size="large"
                  href="#contacto"
                  icon={<MailOutlined />}
                >
                  {t("Contactar")}
                </Button>
                <Button
                  size="large"
                  href="#productos"
                  icon={<ArrowRightOutlined />}
                  className="ghost-button"
                >
                  {t("Ver productos")}
                </Button>
              </div>
              <div className="hero-prompts" aria-label={t("Casos habituales")}>
                {heroPrompts.map((prompt) => (
                  <span key={prompt}>{t(prompt)}</span>
                ))}
              </div>
            </div>

            <HeroWorkspace t={t} />

            <dl className="hero-metrics" aria-label={t("Resumen de Lion Informatics")}>
              <div>
                <dt>{t("España")}</dt>
                <dd>{t("Ingeniería cercana para compañías en España y Unión Europea.")}</dd>
              </div>
              <div>
                <dt>{t("SaaS + a medida")}</dt>
                <dd>{t("Producto, plataforma e integraciones en un mismo ciclo.")}</dd>
              </div>
              <div>
                <dt>B2B</dt>
                <dd>{t("Industria, retail, logística, servicios, educación y hospitality.")}</dd>
              </div>
            </dl>
          </section>

          <section className="intro-band" aria-label={t("Capacidades principales")}>
            <div className="intro-track">
              {[...tickerItems, ...tickerItems].map((item, index) => (
                <span key={`${item}-${index}`}>{t(item)}</span>
              ))}
            </div>
          </section>

          <section className="section-shell split-section">
            <div className="section-copy">
              <p className="eyebrow">{t("Qué construimos")}</p>
              <h2>{t("Plataformas que convierten procesos complejos en operación clara.")}</h2>
              <p>
                {t("Nos interesan los sistemas donde importan los estados, los permisos, la trazabilidad, la adopción del equipo y la conexión con lo que ya existe en la empresa.")}
              </p>
            </div>
            <div className="value-grid">
              {proofPoints.map((point) => (
                <div className="value-item" key={point}>
                  <CheckCircleFilled />
                  <span>{t(point)}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="section-shell products-section" id="productos">
            <div className="section-heading">
              <p className="eyebrow">{t("Suite Lion")}</p>
              <h2>{t("Productos propios y soluciones listas para adaptar.")}</h2>
              <p>
                {t("Estos productos muestran el tipo de sistemas que desarrollamos: negocio real, permisos, datos, operación, diseño y escalabilidad trabajando juntos.")}
              </p>
            </div>

            <div className="products-grid">
              {products.map((product, index) => (
                <ProductCard key={product.name} product={product} index={index} t={t} />
              ))}
            </div>
          </section>

          <section className="studio-band" id="stack">
            <div className="section-shell studio-layout">
              <div className="section-copy">
                <p className="eyebrow">{t("Sistema operativo")}</p>
                <h2>{t("Diseñamos la interfaz y también lo que ocurre detrás.")}</h2>
                <p>
                  {t("La pantalla es solo la parte visible. Debajo hay modelos de datos, permisos, integraciones, colas, auditoría, analítica y despliegues que sostienen el negocio.")}
                </p>
              </div>
              <div className="stack-grid">
                {stackItems.map((item, index) => (
                  <article className="stack-card" key={item.title}>
                    <span className="stack-index">0{index + 1}</span>
                    <div className="tile-icon">{item.icon}</div>
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.text)}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="dark-band" id="sectores">
            <div className="section-shell">
              <div className="section-heading dark-heading">
                <p className="eyebrow">{t("Sectores")}</p>
                <h2>{t("Software para compañías con operaciones reales, no solo pantallas bonitas.")}</h2>
                <p>
                  {t("Trabajamos con procesos de venta, planta, oficina, campo, atención al cliente y dirección. El objetivo es que la tecnología elimine fricción, no que añada otra capa de ruido.")}
                </p>
              </div>
              <div className="sector-grid">
                {sectors.map((sector) => (
                  <article className="sector-tile" key={sector.title}>
                    <div className="tile-icon">{sector.icon}</div>
                    <h3>{t(sector.title)}</h3>
                    <p>{t(sector.text)}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section-shell capabilities-section" id="capacidades">
            <div className="section-heading">
              <p className="eyebrow">{t("Capacidades")}</p>
              <h2>{t("Todo lo necesario para llevar un producto digital de idea a operación.")}</h2>
            </div>
            <div className="capability-grid">
              {capabilities.map((capability) => (
                <article className="capability-card" key={capability.title}>
                  <div className="tile-icon">{capability.icon}</div>
                  <h3>{t(capability.title)}</h3>
                  <p>{t(capability.text)}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="process-band" id="proceso">
            <div className="section-shell process-layout">
              <div className="process-heading">
                <p className="eyebrow">{t("Método")}</p>
                <h2>{t("Un proceso directo para construir con menos incertidumbre.")}</h2>
                <p>
                  {t("Cada fase reduce riesgo: entendemos el negocio, validamos el flujo, construimos con calidad y evolucionamos con datos reales.")}
                </p>
              </div>
              <div className="process-steps">
                {processSteps.map((item) => (
                  <article className="process-step" key={item.step}>
                    <span>{item.step}</span>
                    <div className="process-icon">{item.icon}</div>
                    <div>
                      <h3>{t(item.title)}</h3>
                      <p>{t(item.text)}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section-shell outcomes-section">
            <div className="outcomes-grid">
              {outcomes.map((outcome) => (
                <article className="outcome-card" key={outcome.value}>
                  <strong>{t(outcome.value)}</strong>
                  <p>{t(outcome.label)}</p>
                </article>
              ))}
            </div>
            <div className="faq-panel">
              <div>
                <p className="eyebrow">{t("Antes de empezar")}</p>
                <h2>{t("Preguntas que conviene resolver pronto.")}</h2>
              </div>
              <div className="faq-list">
                {faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{t(faq.question)}</summary>
                    <p>{t(faq.answer)}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="contact-section" id="contacto">
            <div className="section-shell contact-layout">
              <div className="contact-copy">
                <p className="eyebrow">{t("Contacto")}</p>
                <h2>{t("Cuéntanos qué sistema necesita tu empresa.")}</h2>
                <p>
                  {t("El primer paso es un contacto ordenado. Responde estas preguntas y tendremos el contexto necesario para valorar alcance, prioridad, integraciones, riesgos y siguiente reunión.")}
                </p>
                <div className="contact-points">
                  <a href="mailto:info@lioninformatics.com">
                    <MailOutlined />
                    info@lioninformatics.com
                  </a>
                  <span>
                    <EnvironmentOutlined />
                    {t("España · remoto y presencial según proyecto")}
                  </span>
                  <span>
                    <LockOutlined />
                    {t("Datos usados solo para valorar la solicitud")}
                  </span>
                </div>
              </div>

              <ProjectLeadForm messageApi={messageApi} language={language} t={t} />
            </div>
          </section>
        </main>
        <FloatingAIChat messageApi={messageApi} language={language} t={t} />
      </div>
    </ConfigProvider>
  );
}

function FloatingAIChat({
  messageApi,
  language,
  t
}: {
  messageApi: ReturnType<typeof message.useMessage>[0];
  language: LanguageCode;
  t: (text: string) => string;
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [sendingLead, setSendingLead] = useState(false);
  const [readyToConfirm, setReadyToConfirm] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [position, setPosition] = useState<AiChatPosition>(() => {
    if (typeof window === "undefined") return "bottom-left";
    const storedPosition = window.localStorage.getItem("lion-ai-chat-position");
    return isAiChatPosition(storedPosition) ? storedPosition : "bottom-left";
  });
  const [leadDraft, setLeadDraft] = useState<Partial<ProjectLeadValues>>({});
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      role: "assistant",
      content:
        t("Hola, soy el asistente de Lion Informatics. Puedo resolver dudas sobre servicios, productos y ayudarte a preparar una solicitud de proyecto.")
    }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [messages, busy, open]);

  const updatePosition = (nextPosition: AiChatPosition) => {
    setPosition(nextPosition);
    window.localStorage.setItem("lion-ai-chat-position", nextPosition);
  };

  const sendMessage = async () => {
    const content = input.trim();
    if (!content || busy || sendingLead) return;

    const nextMessages: AiChatMessage[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setBusy(true);
    setReadyToConfirm(false);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, leadDraft, language: languageNames[language] })
      });

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(errorBody?.message || "Chat request failed");
      }

      const result = (await response.json()) as AiChatResponse;
      setLeadDraft(result.leadDraft ?? {});
      setReadyToConfirm(Boolean(result.readyToConfirm));
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            result.reply ||
            t("Puedo ayudarte con proyectos, servicios y productos de Lion Informatics. ¿Qué necesitas?")
        }
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            error instanceof Error && error.message !== "Chat request failed"
              ? error.message
              : t("Ahora mismo no puedo responder con IA. Puedes escribir a info@lioninformatics.com o usar el formulario de contacto.")
        }
      ]);
    } finally {
      setBusy(false);
    }
  };

  const submitLead = async () => {
    if (!hasRequiredLeadData(leadDraft) || sendingLead) return;
    setSendingLead(true);

    const values: ProjectLeadValues = {
      name: leadDraft.name ?? "",
      company: leadDraft.company ?? "",
      email: leadDraft.email ?? "",
      phone: leadDraft.phone,
      role: leadDraft.role,
      sector: leadDraft.sector,
      companySize: leadDraft.companySize,
      projectTypes: leadDraft.projectTypes ?? [],
      objective: leadDraft.objective ?? "",
      currentSituation: leadDraft.currentSituation,
      integrations: leadDraft.integrations ?? [],
      platforms: leadDraft.platforms ?? [],
      usersCount: leadDraft.usersCount,
      urgency: leadDraft.urgency,
      budget: leadDraft.budget,
      timeline: leadDraft.timeline ?? "",
      hasRfp: Boolean(leadDraft.hasRfp),
      message: leadDraft.message ?? "",
      privacy: true
    };

    try {
      const response = await fetch("/api/project-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });

      if (!response.ok) {
        throw new Error("Lead request failed");
      }

      const result = (await response.json()) as {
        stored?: boolean;
        email?: {
          admin?: boolean;
          client?: boolean;
        };
      };

      if (result.stored) {
        messageApi.success(t("Solicitud enviada. Te contactaremos para valorar el proyecto."));
      } else if (result.email?.admin || result.email?.client) {
        messageApi.success(t("Solicitud enviada por email. Te contactaremos para valorar el proyecto."));
      } else {
        const subject = `Nuevo proyecto para Lion Informatics - ${values.company}`;
        window.location.href = `mailto:info@lioninformatics.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(buildLeadEmail(values, t))}`;
        messageApi.success(t("Solicitud preparada por email. Supabase aún no está configurado."));
      }

      setReadyToConfirm(false);
      setLeadDraft({});
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            t("Listo. He preparado la solicitud para que el equipo pueda revisar el proyecto y contactar contigo.")
        }
      ]);
    } catch {
      messageApi.error(t("No se pudo enviar la solicitud desde el chat."));
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            t("No he podido enviar los datos. Puedes intentarlo de nuevo o usar el formulario de contacto de la página.")
        }
      ]);
    } finally {
      setSendingLead(false);
    }
  };

  return (
    <aside
      className={`ai-chat is-${position} ${open ? "is-open" : ""}`}
      aria-label={t("Chat con IA")}
    >
      {open && (
        <div className="ai-chat-panel">
          <div className="ai-chat-header">
            <span className="ai-chat-avatar">
              <MessageOutlined />
            </span>
            <div>
              <strong>Lion AI</strong>
              <small>{t("Servicios, productos y proyectos")}</small>
            </div>
            <div className="ai-chat-header-actions">
              <button
                type="button"
                aria-label={t("Configurar posición del chat")}
                aria-expanded={settingsOpen}
                onClick={() => setSettingsOpen((value) => !value)}
              >
                <SettingOutlined />
              </button>
              <button type="button" aria-label={t("Cerrar chat")} onClick={() => setOpen(false)}>
                <CloseOutlined />
              </button>
            </div>
          </div>

          {settingsOpen && (
            <div className="ai-chat-settings" aria-label={t("Posición del chat")}>
              {aiChatPositions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={position === option.value ? "is-active" : ""}
                  aria-pressed={position === option.value}
                  onClick={() => updatePosition(option.value)}
                >
                  {t(option.label)}
                </button>
              ))}
            </div>
          )}

          <div className="ai-chat-messages" ref={scrollRef}>
            {messages.map((chatMessage, index) => (
              <div className={`ai-chat-row ${chatMessage.role}`} key={`${chatMessage.role}-${index}`}>
                <p>{chatMessage.content}</p>
              </div>
            ))}
            {busy && (
              <div className="ai-chat-row assistant">
                <p className="ai-chat-typing">{t("Escribiendo...")}</p>
              </div>
            )}
          </div>

          {readyToConfirm && hasRequiredLeadData(leadDraft) && (
            <div className="ai-chat-confirm">
              <span>{t("¿Quieres enviar estos datos para que Lion Informatics te contacte?")}</span>
              <Button type="primary" size="small" loading={sendingLead} onClick={submitLead}>
                {t("Enviar datos")}
              </Button>
            </div>
          )}

          <div className="ai-chat-input">
            <textarea
              value={input}
              rows={1}
              aria-label={t("Mensaje para Lion AI")}
              placeholder={t("Pregunta sobre Lion Informatics...")}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void sendMessage();
                }
              }}
            />
            <button
              type="button"
              aria-label={t("Enviar mensaje")}
              disabled={busy || sendingLead || !input.trim()}
              onClick={() => void sendMessage()}
            >
              <SendOutlined />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className="ai-chat-launcher"
        aria-label={open ? t("Cerrar chat con IA") : t("Abrir chat con IA")}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseOutlined /> : <MessageOutlined />}
        <span>IA</span>
      </button>
    </aside>
  );
}

function hasRequiredLeadData(values: Partial<ProjectLeadValues>) {
  return Boolean(
    values.name?.trim() &&
    values.company?.trim() &&
    values.email?.trim() &&
    values.sector?.trim() &&
    values.objective?.trim() &&
    values.timeline?.trim() &&
    values.message?.trim() &&
    values.projectTypes?.length
  );
}

function isAiChatPosition(value: string | null): value is AiChatPosition {
  return aiChatPositions.some((position) => position.value === value);
}

function ProjectLeadForm({
  messageApi,
  t
}: {
  messageApi: ReturnType<typeof message.useMessage>[0];
  language: LanguageCode;
  t: (text: string) => string;
}) {
  const [form] = Form.useForm<ProjectLeadValues>();
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const stepFields: (keyof ProjectLeadValues)[][] = [
    ["name", "company", "email", "phone", "role"],
    ["sector", "companySize", "projectTypes", "objective"],
    ["currentSituation", "integrations", "platforms", "usersCount"],
    ["urgency", "budget", "timeline", "hasRfp", "message", "privacy"]
  ];

  const steps = [
    {
      title: t("Datos"),
      content: (
        <div className="form-step-grid">
          <Form.Item
            label={t("Nombre completo")}
            name="name"
            rules={[{ required: true, message: t("Indica tu nombre.") }]}
          >
            <Input placeholder={t("Ej. Ana García")} autoComplete="name" />
          </Form.Item>
          <Form.Item
            label={t("Empresa")}
            name="company"
            rules={[{ required: true, message: t("Indica la empresa.") }]}
          >
            <Input placeholder={t("Ej. IberFactory")} autoComplete="organization" />
          </Form.Item>
          <Form.Item
            label={t("Email corporativo")}
            name="email"
            rules={[
              { required: true, message: t("Indica un email.") },
              { type: "email", message: t("Indica un email válido.") }
            ]}
          >
            <Input placeholder="ana@empresa.es" autoComplete="email" />
          </Form.Item>
          <Form.Item label={t("Teléfono")} name="phone">
            <Input placeholder="+34 600 000 000" autoComplete="tel" />
          </Form.Item>
          <Form.Item label={t("Cargo o responsabilidad")} name="role" className="wide-field">
            <Input placeholder={t("Dirección, operaciones, IT, marketing...")} />
          </Form.Item>
        </div>
      )
    },
    {
      title: t("Proyecto"),
      content: (
        <div className="form-step-grid">
          <Form.Item
            label={t("Sector")}
            name="sector"
            rules={[{ required: true, message: t("Selecciona un sector.") }]}
          >
            <Select
              placeholder={t("Selecciona el sector")}
              options={[
                { value: "Industria", label: t("Industria") },
                { value: "Retail y franquicias", label: t("Retail y franquicias") },
                { value: "Logística", label: t("Logística") },
                { value: "Servicios profesionales", label: t("Servicios profesionales") },
                { value: "Salud", label: t("Salud") },
                { value: "Educación", label: t("Educación") },
                { value: "Hospitality", label: t("Hospitality") },
                { value: "Otro", label: t("Otro") }
              ]}
            />
          </Form.Item>
          <Form.Item label={t("Tamaño de empresa")} name="companySize">
            <Select
              placeholder={t("Número de empleados")}
              options={[
                { value: "1-10", label: "1-10" },
                { value: "11-50", label: "11-50" },
                { value: "51-250", label: "51-250" },
                { value: "251-1000", label: "251-1000" },
                { value: "1000+", label: t("Más de 1000") }
              ]}
            />
          </Form.Item>
          <Form.Item
            label={t("Tipo de proyecto")}
            name="projectTypes"
            className="wide-field"
            rules={[{ required: true, message: t("Selecciona al menos una opción.") }]}
          >
            <Checkbox.Group
              className="option-grid"
              options={[
                { value: "Software a medida", label: t("Software a medida") },
                { value: "SaaS B2B", label: "SaaS B2B" },
                { value: "Automatización interna", label: t("Automatización interna") },
                { value: "Integración con sistemas", label: t("Integración con sistemas") },
                { value: "Portal web o app", label: t("Portal web o app") },
                { value: "Modernización de sistema", label: t("Modernización de sistema") },
                { value: "E-commerce o marketplace", label: t("E-commerce o marketplace") },
                { value: "Analítica y reporting", label: t("Analítica y reporting") }
              ]}
            />
          </Form.Item>
          <Form.Item
            label={t("Objetivo principal")}
            name="objective"
            className="wide-field"
            rules={[{ required: true, message: t("Resume el objetivo del proyecto.") }]}
          >
            <Input.TextArea
              rows={4}
              placeholder={t("Ej. Reducir tareas manuales, lanzar un SaaS, conectar ERP y tienda, controlar operaciones multi-sede...")}
            />
          </Form.Item>
        </div>
      )
    },
    {
      title: t("Alcance"),
      content: (
        <div className="form-step-grid">
          <Form.Item
            label={t("Situación actual")}
            name="currentSituation"
            className="wide-field"
          >
            <Input.TextArea
              rows={4}
              placeholder={t("Describe si usáis Excel, ERP, CRM, software propio, procesos manuales o una plataforma existente.")}
            />
          </Form.Item>
          <Form.Item label={t("Integraciones necesarias")} name="integrations">
            <Select
              mode="multiple"
              placeholder={t("ERP, CRM, pagos...")}
              options={[
                { value: "ERP", label: "ERP" },
                { value: "CRM", label: "CRM" },
                { value: "Stripe/PayPal", label: "Stripe/PayPal" },
                { value: "Supabase", label: "Supabase" },
                { value: "API externa", label: t("API externa") },
                { value: "Dispositivos/IoT", label: t("Dispositivos/IoT") },
                { value: "Email/SMS", label: "Email/SMS" },
                { value: "No lo sé todavía", label: t("No lo sé todavía") }
              ]}
            />
          </Form.Item>
          <Form.Item label={t("Plataformas")} name="platforms">
            <Select
              mode="multiple"
              placeholder={t("Web, móvil, panel interno...")}
              options={[
                { value: "Web responsive", label: t("Web responsive") },
                { value: "Panel administrativo", label: t("Panel administrativo") },
                { value: "PWA", label: "PWA" },
                { value: "iOS/Android", label: "iOS/Android" },
                { value: "Pantallas digitales", label: t("Pantallas digitales") },
                { value: "API backend", label: "API backend" },
                { value: "Portal cliente", label: t("Portal cliente") }
              ]}
            />
          </Form.Item>
          <Form.Item label={t("Usuarios previstos")} name="usersCount" className="wide-field">
            <Select
              placeholder={t("Volumen aproximado")}
              options={[
                { value: "Menos de 50", label: t("Menos de 50") },
                { value: "50-500", label: "50-500" },
                { value: "500-5000", label: "500-5000" },
                { value: "Más de 5000", label: t("Más de 5000") },
                { value: "No definido", label: t("No definido") }
              ]}
            />
          </Form.Item>
        </div>
      )
    },
    {
      title: t("Plan"),
      content: (
        <div className="form-step-grid">
          <Form.Item label={t("Prioridad")} name="urgency">
            <Select
              placeholder={t("Cuándo debe empezar")}
              options={[
                { value: "Urgente", label: t("Urgente") },
                { value: "Este mes", label: t("Este mes") },
                { value: "Este trimestre", label: t("Este trimestre") },
                { value: "Exploratorio", label: t("Exploratorio") }
              ]}
            />
          </Form.Item>
          <Form.Item label={t("Presupuesto estimado")} name="budget">
            <Select
              placeholder={t("Rango orientativo")}
              options={[
                { value: "Menos de 5.000 €", label: t("Menos de 5.000 €") },
                { value: "5.000-15.000 €", label: "5.000-15.000 €" },
                { value: "15.000-40.000 €", label: "15.000-40.000 €" },
                { value: "40.000 €+", label: "40.000 €+" },
                { value: "Necesito orientación", label: t("Necesito orientación") }
              ]}
            />
          </Form.Item>
          <Form.Item
            label={t("Plazo objetivo")}
            name="timeline"
            rules={[{ required: true, message: t("Selecciona un plazo.") }]}
          >
            <Select
              placeholder={t("Plazo esperado")}
              options={[
                { value: "2-4 semanas", label: "2-4 semanas" },
                { value: "1-3 meses", label: "1-3 meses" },
                { value: "3-6 meses", label: "3-6 meses" },
                { value: "6+ meses", label: "6+ meses" },
                { value: "No definido", label: t("No definido") }
              ]}
            />
          </Form.Item>
          <Form.Item
            name="hasRfp"
            valuePropName="checked"
            className="checkbox-line"
          >
            <Checkbox>{t("Tengo briefing, RFP o documentación técnica")}</Checkbox>
          </Form.Item>
          <Form.Item
            label={t("Notas finales")}
            name="message"
            className="wide-field"
            rules={[{ required: true, message: t("Añade cualquier detalle importante.") }]}
          >
            <Input.TextArea
              rows={4}
              placeholder={t("Restricciones, sistemas existentes, fechas críticas, responsables, enlaces o cualquier contexto útil.")}
            />
          </Form.Item>
          <Form.Item
            name="privacy"
            valuePropName="checked"
            className="wide-field checkbox-line"
            rules={[
              {
                validator: (_, value) =>
                  value
                    ? Promise.resolve()
                    : Promise.reject(new Error(t("Acepta el contacto para enviar la solicitud.")))
              }
            ]}
          >
            <Checkbox>
              {t("Acepto que Lion Informatics contacte conmigo para valorar esta solicitud.")}
            </Checkbox>
          </Form.Item>
        </div>
      )
    }
  ];

  const goNext = async () => {
    await form.validateFields(stepFields[currentStep]);
    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  };

  const goBack = () => {
    setCurrentStep((step) => Math.max(step - 1, 0));
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields(stepFields.flat());
      const values = form.getFieldsValue(true) as ProjectLeadValues;
      setSubmitting(true);

      const response = await fetch("/api/project-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as {
          error?: string;
          message?: string;
        } | null;
        throw new Error(errorBody?.message || leadErrorMessage(errorBody?.error));
      }

      const result = (await response.json()) as {
        ok: boolean;
        stored?: boolean;
        configured?: boolean;
        email?: {
          admin?: boolean;
          client?: boolean;
        };
      };

      if (result.stored) {
        messageApi.success(t("Solicitud enviada. Revisaremos el proyecto y te contactaremos."));
      } else if (result.email?.admin || result.email?.client) {
        messageApi.success(t("Solicitud enviada por email. Revisaremos el proyecto y te contactaremos."));
      } else {
        const subject = `Nuevo proyecto para Lion Informatics - ${values.company}`;
        const body = buildLeadEmail(values, t);
        window.location.href = `mailto:info@lioninformatics.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
        messageApi.success(t("Solicitud preparada por email. Supabase aún no está configurado."));
      }

      form.resetFields();
      setCurrentStep(0);
    } catch (error) {
      if (isAntdValidationError(error)) return;
      messageApi.error(
        error instanceof Error && error.message
          ? error.message
          : t("No se pudo enviar la solicitud. Inténtalo de nuevo o escribe por email.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      className="lead-form"
      requiredMark={false}
      initialValues={{
        projectTypes: [],
        integrations: [],
        platforms: [],
        privacy: false,
        hasRfp: false
      }}
    >
      <Steps
        current={currentStep}
        size="small"
        className="lead-steps"
        items={steps.map((step) => ({ title: step.title }))}
      />
      <div className="step-caption">
        <strong>{steps[currentStep].title}</strong>
        <span>
          {currentStep === 0 && t("Quién eres y cómo podemos contactar.")}
          {currentStep === 1 && t("Qué tipo de solución necesita la empresa.")}
          {currentStep === 2 && t("Sistemas, plataformas y volumen operativo.")}
          {currentStep === 3 && t("Prioridad, presupuesto, plazo y cierre.")}
        </span>
      </div>
      {steps[currentStep].content}
      <div className="form-actions">
        <Button disabled={currentStep === 0 || submitting} onClick={goBack}>
          {t("Atrás")}
        </Button>
        {currentStep < steps.length - 1 ? (
          <Button type="primary" icon={<ArrowRightOutlined />} onClick={goNext}>
            {t("Continuar")}
          </Button>
        ) : (
          <Button
            type="primary"
            icon={<ArrowRightOutlined />}
            loading={submitting}
            onClick={handleSubmit}
          >
            {t("Enviar solicitud")}
          </Button>
        )}
      </div>
    </Form>
  );
}

function buildLeadEmail(values: ProjectLeadValues, t: (text: string) => string) {
  const notProvided = t("No indicado");
  return [
    `${t("Nombre")}: ${values.name}`,
    `${t("Empresa")}: ${values.company}`,
    `Email: ${values.email}`,
    `${t("Teléfono")}: ${values.phone ?? notProvided}`,
    `${t("Cargo")}: ${values.role ?? notProvided}`,
    `${t("Sector")}: ${values.sector ?? notProvided}`,
    `${t("Tamaño")}: ${values.companySize ?? notProvided}`,
    `${t("Tipo de proyecto")}: ${(values.projectTypes ?? []).join(", ") || notProvided}`,
    "",
    `${t("Objetivo")}: ${values.objective}`,
    `${t("Situación actual")}: ${values.currentSituation ?? notProvided}`,
    `${t("Integraciones")}: ${(values.integrations ?? []).join(", ") || notProvided}`,
    `${t("Plataformas")}: ${(values.platforms ?? []).join(", ") || notProvided}`,
    `${t("Usuarios previstos")}: ${values.usersCount ?? notProvided}`,
    "",
    `${t("Prioridad")}: ${values.urgency ?? notProvided}`,
    `${t("Presupuesto")}: ${values.budget ?? notProvided}`,
    `${t("Plazo")}: ${values.timeline ?? notProvided}`,
    `${t("Tiene briefing/RFP")}: ${values.hasRfp ? t("Sí") : t("No")}`,
    "",
    `${t("Notas")}: ${values.message}`
  ].join("\n");
}

function isAntdValidationError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "errorFields" in error &&
    Array.isArray((error as { errorFields?: unknown }).errorFields)
  );
}

function leadErrorMessage(error?: string) {
  if (error === "Client confirmation email failed") {
    return "No se pudo enviar el correo de confirmación al cliente. Revisa la configuración SMTP.";
  }

  if (error === "Admin notification email failed") {
    return "No se pudo enviar el aviso interno a info@lioninformatics.com. Revisa la configuración SMTP.";
  }

  if (error === "Supabase insert failed") {
    return "No se pudo guardar la solicitud en Supabase. Revisa la tabla project_leads.";
  }

  return "No se pudo enviar la solicitud. Inténtalo de nuevo o escribe por email.";
}

function HeroWorkspace({ t }: { t: (text: string) => string }) {
  return (
    <div className="hero-workspace" aria-hidden="true">
      <div className="workspace-topbar">
        <span>Workspace</span>
        <b>Lion Informatics</b>
        <i>{t("En producción")}</i>
      </div>
      <div className="workspace-body">
        <aside className="workspace-sidebar">
          <strong>{t("Explorar")}</strong>
          <span className="is-active">{t("Operación")}</span>
          <span>{t("Productos")}</span>
          <span>{t("Integraciones")}</span>
          <span>{t("Analítica")}</span>
        </aside>
        <div className="workspace-canvas">
          <div className="canvas-header">
            <span>{t("Plataforma empresarial")}</span>
            <b>96%</b>
          </div>
          <div className="canvas-flow">
            <span>Lead</span>
            <i />
            <span>ERP</span>
            <i />
            <span>{t("Pago")}</span>
            <i />
            <span>{t("Entrega")}</span>
          </div>
          <div className="canvas-grid">
            <div>
              <small>{t("Integraciones")}</small>
              <strong>18 APIs</strong>
            </div>
            <div>
              <small>{t("Alertas")}</small>
              <strong>42</strong>
            </div>
            <div>
              <small>{t("Paneles")}</small>
              <strong>7</strong>
            </div>
          </div>
          <div className="canvas-chart">
            <span style={{ height: "38%" }} />
            <span style={{ height: "66%" }} />
            <span style={{ height: "54%" }} />
            <span style={{ height: "88%" }} />
            <span style={{ height: "72%" }} />
            <span style={{ height: "94%" }} />
          </div>
        </div>
        <aside className="workspace-inspector">
          <strong>Status</strong>
          <span>{t("Roles sincronizados")}</span>
          <span>{t("Auditoría activa")}</span>
          <span>{t("Backup verificado")}</span>
        </aside>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  index,
  t
}: {
  product: Product;
  index: number;
  t: (text: string) => string;
}) {
  return (
    <article
      className="product-card"
      id={product.slug}
      style={
        {
          "--accent": product.accent,
          "--delay": `${index * 90}ms`
        } as CSSProperties
      }
    >
      <div className="product-copy">
        <div className="product-title-row">
          <div className="product-icon">{product.icon}</div>
          <div>
            <h3>{product.name}</h3>
            <p>{t(product.subtitle)}</p>
          </div>
        </div>
        <p className="product-description">{t(product.description)}</p>
        <div className="product-tags">
          {product.tags.map((tag) => (
            <Tag key={tag}>{t(tag)}</Tag>
          ))}
        </div>
        <div className="use-case-row">
          {product.useCases.map((item) => (
            <span key={item}>{t(item)}</span>
          ))}
        </div>
        <dl className="product-metric">
          <dt>{t(product.metric)}</dt>
          <dd>{t(product.metricLabel)}</dd>
        </dl>
      </div>
      <ProductMockup product={product} t={t} />
    </article>
  );
}

function ProductMockup({ product, t }: { product: Product; t: (text: string) => string }) {
  return (
    <div
      className={`product-mockup ${product.slug}`}
      style={{ "--accent": product.accent } as CSSProperties}
      aria-label={`Mockup de ${product.name}`}
    >
      <div className="mockup-bar">
        <span />
        <span />
        <span />
        <strong>{product.name}</strong>
      </div>
      {product.slug === "givesmile" && <GiveSmileMockup t={t} />}
      {product.slug === "lioncore" && <LionCoreMockup t={t} />}
      {product.slug === "lionsignage" && <LionSignageMockup t={t} />}
      {product.slug === "lionloyalty" && <LionLoyaltyMockup t={t} />}
    </div>
  );
}

function GiveSmileMockup({ t }: { t: (text: string) => string }) {
  return (
    <div className="mockup-body givesmile-body">
      <div className="donation-card">
        <span>{t("Campaña activa")}</span>
        <strong>12.480 €</strong>
        <div className="progress-line">
          <i style={{ width: "78%" }} />
        </div>
      </div>
      <div className="impact-list">
        <span>{t("Pago verificado")}</span>
        <span>{t("Stock reservado")}</span>
        <span>{t("Entrega coordinada")}</span>
      </div>
      <div className="route-strip">
        <b>{t("ONG")}</b>
        <i />
        <b>Marketplace</b>
        <i />
        <b>{t("Donante")}</b>
      </div>
    </div>
  );
}

function LionCoreMockup({ t }: { t: (text: string) => string }) {
  return (
    <div className="mockup-body core-body">
      <div className="time-ring">
        <strong>96%</strong>
        <span>{t("asistencia")}</span>
      </div>
      <div className="core-table">
        <span>{t("Turno mañana")}</span>
        <span>{t("Fichaje OK")}</span>
        <span>{t("Documento")}</span>
        <span>{t("Firmado")}</span>
        <span>{t("Horas extra")}</span>
        <span>{t("Validar")}</span>
      </div>
    </div>
  );
}

function LionSignageMockup({ t }: { t: (text: string) => string }) {
  return (
    <div className="mockup-body signage-body">
      <div className="display-preview">
        <strong>{t("Menú Planta 02")}</strong>
        <span>{t("Online · 8 pantallas")}</span>
      </div>
      <div className="playlist">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function LionLoyaltyMockup({ t }: { t: (text: string) => string }) {
  return (
    <div className="mockup-body loyalty-body">
      <div className="loyalty-card">
        <span>{t("Tarjeta digital")}</span>
        <strong>1.240 pts</strong>
      </div>
      <div className="campaign-chart">
        <i style={{ height: "36%" }} />
        <i style={{ height: "58%" }} />
        <i style={{ height: "46%" }} />
        <i style={{ height: "81%" }} />
        <i style={{ height: "68%" }} />
      </div>
    </div>
  );
}
