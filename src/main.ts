import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideClientHydration()
  ]
})
.catch(err => console.error(err));
