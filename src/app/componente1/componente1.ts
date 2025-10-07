import { Component } from '@angular/core';

@Component({
  selector: 'app-componente1',
  imports: [],
  templateUrl: './componente1.html',
  styleUrl: './componente1.css'
})
export class Componente1 {
fecha : Date = new Date();

getDiasHastaFinDeAnio(): number {

  const finDeAnio = new Date(this.fecha.getFullYear(), 11, 31); // 11 = diciembre (meses empiezan en 0)
  
  // Calculamos la diferencia en milisegundos
  const diferencia = finDeAnio.getTime() - this.fecha.getTime();

  // Convertimos milisegundos a días
  const diasRestantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24));

  return diasRestantes;
}


}
