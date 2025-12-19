import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  // NO pongas http://localhost:3000 ni 53925.
  // Al usar '/api', el navegador usará automáticamente el dominio actual (app4.local)
  private url = '/api'; 

  constructor(private http: HttpClient) { }

  // Cambiamos a 'saludar' para que coincida con el backend
  enviarMensaje(contenido: string) {
    return this.http.post(`${this.url}/saludar`, { nombre: contenido });
  }

  getSaludo() {
    return this.http.post(`${this.url}/saludar`, { nombre: 'Sistema' });
  }
}