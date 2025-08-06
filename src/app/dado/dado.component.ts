import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, ParamMap } from '@angular/router';

interface Factura {
    date: Date;
    photo: string | ArrayBuffer | null;
    description: string;
    typeCost: string;
    taxable: boolean;
    tps: string;
    tvq: string;
    total: number;
  }

@Component({
  selector: 'app-dado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dado.component.html',
  styleUrl: './dado.component.css'
})
export class DadoComponent implements OnInit {
  

  urlDate: string | null = null;
  urlDescription: string | null = null;
  urlTps: string | null = null;
  urlTvq: string | null = null;
  urlTotal: string | null = null;

public facturaForm!: FormGroup;
  facturas: Factura[] = [];
  editingIndex: number | null = null;
  img: any;
  images: string[] = [];
  imageUrl: any = null; // URL de la imagen cargada
  resizedImageUrl: string | null = null; // URL de la imagen redimensionada
  scalePercentage: number = 100; // Porcentaje de escala inicial
  // scale: number = 100;

  constructor(private route: ActivatedRoute, private fb: FormBuilder){}

  private onInitForm():void{
        this.facturaForm = this.fb.group({
          date: ['', Validators.required],
          photo: [null],
          description: ['', [Validators.required]],
          typeCost: ['', Validators.required],
          taxable: [false],
          tps: ['', Validators.required],
          tvq: ['', Validators.required],
          total: [0, [Validators.required, Validators.min(0)]]
        });
      };
  
  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const urlDate = params.get('urlDate');
      const urlDescription = params.get('urlDescription');
      const urlTps = params.get('urlTps');
      const urlTvq = params.get('urlTvq');
      const urlTotal = params.get('urlTotal');
    })
    console.log(this.route.snapshot.paramMap.get('urlDate'));    
    console.log(this.route.snapshot.paramMap.get('urlDescription'));
    console.log(this.route.snapshot.paramMap.get('urlTps'));
    console.log(this.route.snapshot.paramMap.get('urlTvq'));
    console.log(this.route.snapshot.paramMap.get('urlTotal'));
  }

  onSubmit() {
        if (this.facturaForm.valid) {
          const factura: Factura = this.facturaForm.value;
          if (this.editingIndex !== null) {
            this.facturas[this.editingIndex] = factura;
          } else { this.facturas.push(factura);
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
