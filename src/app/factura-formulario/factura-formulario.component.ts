import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-factura-formulario',
  imports: [],
  templateUrl: './factura-formulario.component.html',
  styleUrl: './factura-formulario.component.css'
})
export class FacturaFormularioComponent {
  constructor(private route: ActivatedRoute){
    this.route.params.subscribe(params => console.log(params));
  }  

}
