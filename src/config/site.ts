/**
 * Course-specific settings used by the common BaseLayout.
 * The layout, shell.css and the overall look are identical in the four courses;
 * only what is in this file (and palette.css) changes.
 */
export interface NavItem { id: string; href: string; icon: string; ca: string; es: string }

export const SITE = {
  id: 'markdown',
  brand: { ca: 'Aprèn Markdown', es: 'Aprende Markdown' },
  tagline: { ca: 'Curs interactiu', es: 'Curso interactivo' },
  description: { ca: "Plataforma interactiva per aprendre Markdown", es: "Plataforma interactiva para aprender Markdown" },
  themeColor: '#6366f1',
  /** White glyph drawn on the brand gradient (sidebar, header, footer). */
  logo: '<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 70V30l16 22 16-22v40"/><path d="M74 30v40"/><path d="M61 57l13 13 13-13"/></g></svg>',
  nav: [
    {
      "id": "home",
      "href": "/",
      "icon": "home",
      "ca": "Inici",
      "es": "Inicio"
    },
    {
      "id": "chapters",
      "href": "/chapters",
      "icon": "book",
      "ca": "Capítols",
      "es": "Capítulos"
    },
    {
      "id": "playground",
      "href": "/playground",
      "icon": "pen",
      "ca": "Espai lliure",
      "es": "Espacio libre"
    },
    {
      "id": "reference",
      "href": "/reference",
      "icon": "info",
      "ca": "Referència",
      "es": "Referencia"
    },
    {
      "id": "stats",
      "href": "/stats",
      "icon": "chart",
      "ca": "Estadístiques",
      "es": "Estadísticas"
    }
  ] as NavItem[],
};
