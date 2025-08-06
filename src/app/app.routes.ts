import { Routes } from '@angular/router';
import { FacturaFormularioComponent } from './factura-formulario/factura-formulario.component';
import { DadoComponent } from './dado/dado.component';
import { CoursesComponent } from './courses/courses.component';

export const routes: Routes = [
    // {
    //     path: ':urlDescription/:urlTps', 
    //     loadComponent: () => 
    //     import('./courses/courses.component').then(c => c.CoursesComponent),
    // },
    // {
    //     path: 'dado', component: DadoComponent
    // },
    // {
    //     path: 'dado/:urlDescrption', component: DadoComponent
    // },
    // {
    //     path: 'factura-formulario/:parameter', component: FacturaFormularioComponent
    // },
    // {
    //     path: ':id', component: CoursesComponent
    // }

    {
        path: ':urlDescription/:urlTps/:urlTvq/:urlTotal', 
        loadComponent: () => 
        import('./form-factura/form-factura.component').then(c => c.FormFacturaComponent),
    }

];
