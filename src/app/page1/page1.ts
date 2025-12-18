import { CommonModule, NgClass, NgFor, NgForOf, NgIf } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { single } from 'rxjs';
import { ConvertePipe } from "../converte-pipe";

@Component({
  selector: 'app-page1',
  imports: [FormsModule, NgFor, RouterLink, CommonModule, ConvertePipe],
  templateUrl: './page1.html',
  styleUrl: './page1.css',
})
export class Page1 {

    searchtext : string ="" //variable for the search box

    divclassname = signal<string>("") //signal variable for the div class name

   changebgcolor(classname :string){ //function to change the div class name

    this.divclassname.set(classname)
  }



page2siginal = signal<string>("") //signal variable to send data to page2 component

senddatatopage2(data:string){ //function to send data to page2 component

  this.page2siginal.set(data)

}



currentPage : number = 0 ;

imgs=[


  {
    title:'at beach',
    url:'https://plus.unsplash.com/premium_photo-1669750817438-3f7f3112de8d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhY2h8ZW58MHx8MHx8fDA%3D'

  },


  {
    title:'at space',
    url:'https://plus.unsplash.com/premium_photo-1690571200236-0f9098fc6ca9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3BhY2V8ZW58MHx8MHx8fDA%3D'
  },
  {
    title:'at forst',
    url:'https://plus.unsplash.com/premium_photo-1669613233557-1676c121fe73?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9yc3R8ZW58MHx8MHx8fDA%3D'

  },


  {
    title:'at beach',
    url:'https://plus.unsplash.com/premium_photo-1669750817438-3f7f3112de8d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhY2h8ZW58MHx8MHx8fDA%3D'

  },


  {
    title:'at space',
    url:'https://plus.unsplash.com/premium_photo-1690571200236-0f9098fc6ca9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3BhY2V8ZW58MHx8MHx8fDA%3D'
  },
  {
    title:'at forst',
    url:'https://plus.unsplash.com/premium_photo-1669613233557-1676c121fe73?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9yc3R8ZW58MHx8MHx8fDA%3D'

  },




  {
    title:'at beach',
    url:'https://plus.unsplash.com/premium_photo-1669750817438-3f7f3112de8d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhY2h8ZW58MHx8MHx8fDA%3D'

  },


  {
    title:'at space',
    url:'https://plus.unsplash.com/premium_photo-1690571200236-0f9098fc6ca9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3BhY2V8ZW58MHx8MHx8fDA%3D'
  },
  {
    title:'at forst',
    url:'https://plus.unsplash.com/premium_photo-1669613233557-1676c121fe73?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9yc3R8ZW58MHx8MHx8fDA%3D'

  },




];


name:string=''
date:string=''
amount :any ;
tokilometer :any ;

car = {
  type:'sedan',
model:'toyota',
year:2020,

}

onchangename(value:string){

this.name=value;
}


onchangedate(value:string){

this.date=value;
}


onamountchange(value:string){

  this.amount=parseFloat(value)
}

changetokilometr(value:string){
this.tokilometer=parseFloat(value)
}


}
