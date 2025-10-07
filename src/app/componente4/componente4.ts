import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente4',
  imports: [CommonModule, FormsModule], 
  templateUrl: './componente4.html',
  styleUrls: ['./componente4.css']
})
export class Componente4 {

  correo: string = '';
  contrasena: string = '';
  enviado: boolean = false;

  enviar(): void {
    this.enviado = true;
  }
}