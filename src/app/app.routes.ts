import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Component } from '@angular/core';
import { Customer } from './customer/customer';
import { Page1 } from './page1/page1';
import { Service } from './service/service';
import { Getapi } from './home/getapi/getapi';

export const routes: Routes = [
{path: '', redirectTo:'home', pathMatch: 'full',},
  {path: 'home', component: Home},
  {path: 'about', component:About},
  {path: 'customer', component:Customer},
  {path:'page1' , component:Page1},
  {path: 'service', component:Service},
  {path: 'getapi',component:Getapi}
];
