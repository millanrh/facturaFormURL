import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Factura {
  date: Date;
  photo: string | ArrayBuffer | null;
  description: string;
  typeCost: string;
  taxable: boolean;
  tps: number;
  tvq: number;
  total: number;
}

@Component({
  selector: 'app-form-factura',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-factura.component.html',
  styleUrl: './form-factura.component.css'
})
export class FormFacturaComponent {

  facturaForm: FormGroup = new FormGroup({
    date: new FormControl(),
    description: new FormControl(),
    typeCost: new FormControl(),
    taxable: new FormControl(),
    tps: new FormControl(),
    tvq: new FormControl(),
    total: new FormControl()
  });
  facturas: Factura[] = [];
  editingIndex: number | null = null;
  img: any;
  images: string[] = [];
  imageUrl: any = null; // URL de la imagen cargada
  resizedImageUrl: string | null = null; // URL de la imagen redimensionada
  scalePercentage: number = 100; // Porcentaje de escala inicial
  i: number = 0;
  // scale: number = 100;

  constructor(private fb: FormBuilder, private router: Router, private route: ActivatedRoute){}

  //Estos Inputs es si usa en mode standalone
  @Input() urlDescription?: string;
  @Input() urlTps?: number;
  @Input() urlTvq?: number;
  @Input() urlTotal?: number;
  
  private onInitForm():void {
    this.facturaForm = this.fb.group({
      date: ['', Validators.required],
      photo: [null],
      description: ['', [Validators.required]],
      typeCost: ['', Validators.required],
      taxable: [false],
      tps: [0, Validators.required],
      tvq: [0, Validators.required],
      total: [0, [Validators.required, Validators.min(0)]]
    });
  };    

  ngOnInit() {
    this.facturaForm = this.fb.group({
      date: ['date'],
      photo: ['photo'],      
      description: ['urlDescription'],
      typeCost: ['typeCost'],
      taxable: ['taxable'],
      tps: ['urlTps'],
      tvq: ['urlTvq'],
      total: ['urlTotal']
    });
    this.route.params.subscribe(params => {
      this.facturaForm.patchValue({
        description: params['urlDescription'],
        tps: params['urlTps'],
        tvq: params['urlTvq'],
        total: params['urlTotal']
      });
    });
  }
  
  onSubmit() {
    if (this.facturaForm.valid) {
      const factura: Factura = this.facturaForm.value;
      if (this.editingIndex !== null) {
        this.facturas[this.editingIndex] = factura;
        } else {
          this.facturas.push(factura);
          }
          this.resetForm();
        }
      }
  
  resetForm() {
    this.facturaForm.reset();
    this.editingIndex = null;
  }
  
  onEdit(index: number) {
    this.editingIndex = index;
    this.facturaForm.patchValue(this.facturas[index]);
  }

  onDelete(index: number) {
    this.facturas.splice(index, 1);
  }

  onImageUpload(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.facturaForm.patchValue({ photo: reader.result });
        this.imageUrl = reader.result;
        this.resizedImageUrl = null;
        this.images.push(e.target.result); 
        };
        reader.readAsDataURL(input.files[0]);
      }
    }
  
   // Redimensionar la imagen
  resizeImage(): void {
    if (this.imageUrl) {
      const img = new Image();
      img.src = this.imageUrl.toString();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const width = img.width * (this.scalePercentage / 100);
          const height = img.height * (this.scalePercentage / 100);
          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);
          this.resizedImageUrl = canvas.toDataURL();
        }
      };
    }
  }

// Guardar la imagen redimensionada
saveImage(): void {
  if (this.resizedImageUrl) {
    const link = document.createElement('a');
    link.href = this.resizedImageUrl;
    link.download = 'resized_image.png';
    link.click();
    }
  }

addImage(event: any): void {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.images.push(e.target?.result as string);
    };
    reader.readAsDataURL(file);
    event.target.value = ''; // Limpiar el input después de cargar la imagen
    } else {
      alert('Por favor elige una imagen.');
    }
  }

deleteImage(index: number): void {
  this.images.splice(index, 1);
  this.facturas![index].photo = null;
  // this.updateJsonData();
}

getJson() {
  return JSON.stringify(this.facturas, null, 2);
}

printImage(imageSrc: string): void {
  const printWindow = window.open('', '', 'height=600,width=800');
  printWindow?.document.write('<html><head><title>Imprimir Imagen</title></head><body>');
  printWindow?.document.write('<img src="' + imageSrc + '" style="width:100%;"/>');
  printWindow?.document.write('</body></html>');
  printWindow?.document.close();
  printWindow?.print();
}

printFactura(índice: number) {
  const factura = this.facturas[índice];
  const printWindow = window.open('', '_blank');
  printWindow?.document.write(`
  <html>
  <head>
  <title>Factura</title>
  <style>
  body { font-family: Arial, sans-serif; }
  h1 { align-text: center; }
  .factura { margin: 20px; }
  .factura div { margin-bottom: 10px; }
  </style>
  </head>
  <body>
  <h1>Factura</h1>
  <div class="factura">
  <div><strong>Fecha:</strong> ${factura.date}</div>
  <div><strong>Descripción:</strong> ${factura.description}</div>
  <div><strong>Tipo de Costo:</strong> ${factura.typeCost}</div>
  <div><strong>Imponible:</strong> ${factura.taxable}</div>
  <div><strong>TPS:</strong> ${factura.tps}</div>
  <div><strong>TVQ:</strong> ${factura.tvq}</div>
  <div><strong>Total:</strong> ${factura.total}</div>
  <div><strong>Foto:</strong></div>
  <img src="${factura.photo}" style="max-width: 100%; height: auto;"/>
  </div>
  <script>ventana.imprimir(); ventana.cerrar();</script>
  </cuerpo>
  </html>
  `);
  printWindow?.document.close();
  }
}


