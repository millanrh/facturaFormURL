import { Component, Input } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, ParamMap} from '@angular/router';

@Component({
  selector: 'app-courses',  
  imports: [],  
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent {

  description: string | null = '';
  date: any;
  fecha: any | null = null;  
  
  // constructor(private route: ActivatedRoute, private fb: FormBuilder){} 
  
  @Input() urlDescription?: string;
  @Input() urlTps?: number;

  ngOnInit(){
    // this.route.params.subscribe(params => this.date = params['date']);
    // this.route.paramMap.subscribe(params => {
    //   this.date = params.get('urlDate');
    //   console.log(this.date);
    // });
    // this.route.paramMap.subscribe(params => {
    //   this.description = params.get('id');
    //   console.log(this.description);
    // });   
      
    console.log('Description =>', this.urlDescription);    
  } 

}
