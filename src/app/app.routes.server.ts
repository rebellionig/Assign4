import { ServerRoute, RenderMode } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Server },          // корень '/'
  { path: 'dashboard', renderMode: RenderMode.Server }, // Dashboard
  { path: '**', renderMode: RenderMode.Server }        // wildcard для остальных
];
