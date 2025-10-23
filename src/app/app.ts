import { Component } from '@angular/core';
import { Registro } from './registro/registro';  

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Registro],  
  template: '<app-registro></app-registro>',
  styleUrls: ['./app.css']
})
export class App {
  title = 'frontprueba';
}