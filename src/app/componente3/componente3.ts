import { Component, OnInit } from '@angular/core';
import { ServicioFactura } from '../servicio-factura';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-componente3',
  imports: [CommonModule],
  templateUrl: './componente3.html',
  styleUrl: './componente3.css'
})
export class Componente3 implements OnInit {

  a = 15;    
  b = 23;   
  total!: number;
  
  constructor(private servicioFactura: ServicioFactura) {}
  
  ngOnInit(): void {
     this.total = this.servicioFactura.calcularTotal(this.a, this.b);
  }

}
