import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacturaFormularioComponent } from './factura-formulario.component';

describe('FacturaFormularioComponent', () => {
  let component: FacturaFormularioComponent;
  let fixture: ComponentFixture<FacturaFormularioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacturaFormularioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacturaFormularioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
