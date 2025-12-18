import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

//about component declaration
@Component({
  selector: 'app-about',
  imports: [CommonModule ,FormsModule, ],
  templateUrl: './about.html',
  styleUrl: './about.css',
})

export class About {
products:{name:string; price:number ; model:number;}[]=[
{name:'aaaa', price:11 , model:111},
{name:'bbbb', price:14 , model:101},
{name:'cccc', price:17 , model:171},
{name:'dddd', price:19 , model:141},



]


}
