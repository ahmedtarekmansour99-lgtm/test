import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-customer',
  imports: [FormsModule,CommonModule,NgFor],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer {

inputText : string =''


peoples:{name:string,job:string,age:number,}[]=[

{name:'ahmed', job: 'eng', age:26},
{name:'ali', job: 'yyy', age:69},

]



}





