import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';  
import { CommonModule } from '@angular/common';  

@Component({
  selector: 'app-registro',
  standalone: true,  
  imports: [FormsModule, CommonModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class Registro{
  nombre: string = '';
  correo: string = '';
  submitted: boolean = false;
  errors: any = {};

  
  onSubmit(): void {
    
    this.errors = {};

    if (!this.nombre.trim()) {
      this.errors.nombre = 'El nombre es requerido';
    }

    if (!this.correo.trim()) {
      this.errors.correo = 'El correo es requerido';
    } else if (!this.isValidEmail(this.correo)) {
      this.errors.correo = 'El correo no es válido';
    }

    if (Object.keys(this.errors).length === 0) {
      this.submitted = true;
    }
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  reset(): void {
    this.nombre = '';
    this.correo = '';
    this.submitted = false;
    this.errors = {};
  }
}