import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DadoComponent } from "./dado/dado.component";
import { FacturaFormularioComponent } from "./factura-formulario/factura-formulario.component";
import { CoursesComponent } from "./courses/courses.component";
import { FormFacturaComponent } from './form-factura/form-factura.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormFacturaComponent, CommonModule],  
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  

}
