import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http'; // Nueva forma de usar el cliente HTTP

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient() // Esto permite que tu servicio funcione
  ]
}).catch(err => console.error(err));