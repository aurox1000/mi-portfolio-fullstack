// El TIPO, para poder declarar la propiedad
import type { Icon } from '@tabler/icons-react';

// Los COMPONENTES que vas a usar
import {
  IconCode,
  IconPackage,
  IconClipboardCheck,
  IconChartRadar,
  IconShoppingCart,
  IconTool,
  IconBuildingCommunity,
  IconDeviceMobile,
} from '@tabler/icons-react';


// Union type: los únicos 3 valores válidos para el estado.
// Reemplaza al enum de C#. Ventaja: el editor te autocompleta
// las opciones y te marca error si escribes "completo" en vez de "completado".
export type ProjectStatus = 'completado' | 'en-progreso' | 'planeado';

export interface Project {
  id: string;              // slug único en minúsculas: sirve de key en React y de URL a futuro
  title: string;
  description: string;
  tech: string[];          // ["C#", "Blazor", "SQL Server"] → luego se pintan como badges
  status: ProjectStatus;
   icon: Icon;  
  // El "?" marca la propiedad como OPCIONAL.
  // Un proyecto planeado todavía no tiene repo ni demo: simplemente se omiten.
  repoUrl?: string;
  demoUrl?: string;
  image?: string;
  featured?: boolean;
  /** Desarrollado antes en un entorno laboral; esta versión se reconstruye desde cero. */
  builtAtWork?: boolean;
}

// El ": Project[]" le dice a TS que valide cada objeto contra el contrato.
export const projects: Project[] = [
  {
    id: 'portafolio-principal',
    title: 'Portafolio Principal',
    description:
      'Portafolio personal con React, TypeScript y Tailwind.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    status: 'en-progreso',
    icon: IconCode,
    repoUrl: 'https://github.com/aurox1000/mi-portfolio-fullstack',
    demoUrl: 'https://aurox1000.github.io/mi-portfolio-fullstack',
  },
  {
    id: 'sistema-inventarios',
    title: 'Sistema de Inventarios',
    description: 'Gestión de stock con MVVM y Repository Pattern.',
    tech: ['C#', 'Blazor', 'Radzen', 'SQL Server', 'EF Core'],
    status: 'planeado',
    icon: IconPackage,
    builtAtWork: true,
    featured: true,
  },
  {
    id: 'control-asistencias',
    title: 'Control de Asistencias',
    description: 'Roles de usuario y reportes exportables.',
    tech: ['Laravel', 'React', 'MySQL', 'Sanctum'],
    status: 'planeado',
    icon: IconClipboardCheck,
    builtAtWork: true,
  },
  {
    id: 'matriz-habilidades',
    title: 'Matriz de Habilidades',
    description: 'Gráficas interactivas y filtros por área.',
    tech: ['Laravel', 'React', 'MySQL', 'Chart.js'],
    status: 'planeado',
    icon: IconChartRadar,
    builtAtWork: true,
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    description: 'Tienda con pagos reales, SEO y chatbot IA.',
    tech: ['Django', 'React', 'PostgreSQL', 'MercadoPago', 'DRF'],
    status: 'planeado',
    icon: IconShoppingCart,
    featured: true
  },
  {
    id: 'servicios-tech',
    title: 'Sistema de Servicios Tech',
    description: 'Cotizador online y mapa de cobertura.',
    tech: ['C#', 'Blazor', 'Radzen', 'SQL Server', 'EF Core'],
    status: 'planeado',
    icon: IconTool
  },
  {
    id: 'sistema-multitenant',
    title: 'Sistema Multitenant',
    description: 'Tenants, roles y subdominios dinámicos.',
    tech: ['Laravel', 'Vue', 'MySQL', 'Pinia', 'Sanctum'],
    status: 'planeado',
    icon: IconBuildingCommunity,
    builtAtWork: true,
  },
  {
    id: 'app-movil-flutter',
    title: 'App Móvil',
    description: 'App móvil con BLoC conectada por API REST.',
    tech: ['Flutter', 'Dart', 'BLoC', 'Material Design'],
    status: 'planeado',
    icon: IconDeviceMobile
  },
];
