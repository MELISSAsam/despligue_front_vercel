import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para el input [(ngModel)]
import { ApiService } from './api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  respuesta: any = {};
  textoUsuario: string = ''; // Lo que el usuario escribe
  statusEnvio: string = '';  // Mensaje de éxito/error

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.checkConexion();
  }

  checkConexion() {
    this.apiService.getSaludo().subscribe({
      next: (data) => this.respuesta = data,
      error: () => this.respuesta = { mensaje: 'Backend desconectado' }
    });
  }

  enviarAlBackend() {
    if (!this.textoUsuario) return;
    
    this.apiService.enviarMensaje(this.textoUsuario).subscribe({
      next: (res: any) => {
        this.statusEnvio = '✅ ¡Conectado y Recibido!';
        console.log('Respuesta:', res);
      },
      error: (err) => {
        this.statusEnvio = '❌ Error de conexión';
        console.error(err);
      }
    });
  }
}