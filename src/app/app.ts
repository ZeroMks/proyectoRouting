import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';


import { Componente1 } from './componente1/componente1';
import { Componente2 } from './componente2/componente2';
import { Componente3 } from './componente3/componente3';
import { Componente4 } from './componente4/componente4';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyectoRouting');
}

