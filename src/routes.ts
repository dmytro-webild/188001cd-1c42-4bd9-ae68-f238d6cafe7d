export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/buchung', label: 'Online-Buchung', pageFile: 'BuchungPage' },
  { path: '/impressum', label: 'Impressum', pageFile: 'ImpressumPage' },
  { path: '/datenschutz', label: 'Datenschutz', pageFile: 'DatenschutzPage' },
];
