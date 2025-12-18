import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormControlName, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-getapi',
  imports: [ReactiveFormsModule,FormsModule,],
  templateUrl: './getapi.html',
  styleUrl: './getapi.css',
})
export class Getapi implements OnInit {
[x: string]: any;


ngOnInit(): void {
    this.getuserlist()
}

form1:FormControl=new FormControl('',Validators.required,)




formname:string = ''
formlastname:string=''


formage : FormControl= new FormControl()




//api get
http=inject(HttpClient)


userlist:any[]=[]

getuserlist(){

this.http.get("https://api.freeprojectapi.com/api/GoalTracker/getAllUsers").subscribe((res:any)=>{

this.userlist=res;
})


}






}

