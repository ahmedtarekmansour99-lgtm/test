import { CommonModule, NgFor } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ElementRef, ViewChild } from '@angular/core';
import { DatePipe, NgClass, NgIf, NgSwitchCase, NgSwitchDefault, NgSwitch } from '@angular/common';
import { Service } from "../service/service";

import { Getapi } from './getapi/getapi';
// تعريف هيكل البيانات (Interface)
interface CourseItem {
  id: number;
  type: string; // Software, Multiple, EPM
  title: string;
  duration: string;
  format: string;
  badges: string[]; // ['Learning Path', 'Certification']
  status: string;
}

interface ScheduledExam {
  id: number;
  examName: string;
  certification: string;
  scheduledDate: string;
  time: string;
  status: string;
}
interface examtable {

name:string
id:string
date:string
score:number



}









@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule, NgFor, RouterLink, ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {



// inProgressItems
inProgressItems: CourseItem[] = [
    {
      id: 1,
      type: 'Multiple',
      title: 'Become An Oracle APEX Developer Professional (2025)',
      duration: '22h 12m',
      format: 'Multiple choice',
      badges: ['Learning Path', 'Certification'],
      status: 'In Progress'
    },
    {
      id: 2,
      type: 'Software',
      title: 'Database Developer on Oracle Cloud (APEX)',
      duration: '33h 49m',
      format: 'Multiple choice',
      badges: ['Learning Path', 'Certification',],
      status: 'In Progress',
    },
    {
      id: 3,
      type: 'Multiple',
      title: 'Oracle APEX Developer Professional',
      duration: '18h 34m',
      format: 'Database Developer',
      badges: ['Course','Learning Path',],
      status: 'In Progress'
    },
     {
      id: 4,
      type: 'EPM',
      title: 'Become a Certified Enterprise Data Management Implementer',
      duration: '18h 12m',
      format: 'Multiple choice',
      badges: ['Learning Path', 'Certification'],
      status: 'In Progress'
    },
{
      id: 5,
      type: 'EPM',
      title: 'Become a Certified Enterprise Data Management Implementer',
      duration: '18h 12m',
      format: 'Multiple choice',
      badges: ['Learning Path', 'Certification'],
      status: 'In Progress'
    },
    {
      id: 6,
      type: 'EPM',
      title: 'Become a Certified Enterprise Data Management Implementer',
      duration: '18h 12m',
      format: 'Multiple choice',
      badges: ['Learning Path', 'Certification'],
      status: 'In Progress'
    },
{
      id: 7,
      type: 'EPM',
      title: 'Become a Certified Enterprise Data Management Implementer',
      duration: '18h 12m',
      format: 'Multiple choice',
      badges: ['Learning Path', 'Certification'],
      status: 'In Progress'
    },
    {
      id: 8,
      type: 'aos',
      title: 'Become a Certified Enterprise Data Management Implementer',
      duration: '18h 12m',
      format: 'Multiple choice',
      badges: ['Learning Path', 'Certification'],
      status: 'In Progress'
    },{
      id: 9,
      type: 'zzzz',
      title: 'Become a Certified Enterprise Data Management Implementer',
      duration: '18h 12m',
      format: 'Multiple choice',
      badges: ['Learning Path', 'Certification'],
      status: 'In Progress'
    },

  ];
// scheduledExams
scheduledExams: ScheduledExam[] = [
    {
      id: 1,
      examName: 'Oracle APEX Developer Professional Exam',
      certification: 'APEX Certified',
      scheduledDate: '2026-01-15', // يفضل صيغة ISO أو Date Object
      time: '10:00 AM EET',
      status: 'Scheduled'
    },
    {
      id: 2,
      examName: 'Fusion Cloud HCM Process Essentials',
      certification: 'HCM Certified',
      scheduledDate: '2026-02-20',
      time: '02:00 PM EET',
      status: 'Scheduled'
    },
    {
      id: 3,
      examName: 'Enterprise Data Management (Practice)',
      certification: 'EDM Practice',
      scheduledDate: '2026-01-05',
      time: '09:00 AM EET',
      status: 'Pending'
    }
  ];

ahmedexam:examtable[]=[
{
name:'english',
id:'eng1',
date:'18/12/2025',
score:87,

},
{
name:'history',
id:'his1',
date:'20/12/2025',
score:92,

},
{
name:'math',
id:'math1',
date:'22/12/2025',
score:72,

},



]










  @ViewChild('cardsContainer') cardsContainer!: ElementRef;

  // 1. قائمة التبويبات المتاحة (عشان نلف عليهم في الـ HTML)
  tabs: string[] = [
    'In Progress',
    'My Scheduled Exams',
    'My Live Sessions',
    'My Favorites',
    'My Scheduled Labs'
  ];

  // 2. متغير لحفظ التبويب النشط حالياً (الافتراضي هو الأول)
  activeTab: string = 'In Progress';

  // 3. دالة لتغيير التبويب عند الضغط
  setActiveTab(tabName: string) {
    this.activeTab = tabName;
  }



  // 1. الإمساك بـ div الكروت من الـ HTML

  // 2. دالة التحريك لليمين
  scrollRight() {
    this.cardsContainer.nativeElement.scrollBy({
      left: 450, // المسافة اللي هيتحركها (تقريباً عرض كارت واحد)
      behavior: 'smooth' // عشان الحركة تكون ناعمة
    });
  }

  // 3. دالة التحريك لليسار
  scrollLeft() {
    this.cardsContainer.nativeElement.scrollBy({
      left: -450, // بالسالب عشان يرجع لورا
      behavior: 'smooth'
    });
  }

  ngOnInit(): void {
    // يمكنك هنا استدعاء خدمة (Service) لجلب البيانات من API
  }

//search tab

parentvariable : any = 'hello hi'


searchTerm: string = '';
  filteredRoutes: any[] = [];

  // قائمة بالصفحات المتاحة في تطبيقك
  availableRoutes = [
    { name: 'home', path: '/home' },
    { name: 'about', path: '/about' },
    { name: 'customer', path: '/customer' },
    { name: 'page1', path: '/page1' },
    { name: 'service', path: '/service' },


  ];

  constructor(private router: Router) { }

  // 🔎 دالة البحث والفلترة
  filterRoutes() {
    const term = this.searchTerm.toLowerCase();

    if (!term) {
      // إذا كان حقل البحث فارغاً، أخفِ قائمة النتائج
      this.filteredRoutes = [];
      return;
    }

    // فلترة القائمة بناءً على بداية الكلمة
    this.filteredRoutes = this.availableRoutes.filter(route => {
      // تحقق من أن اسم الصفحة (name) يبدأ بكلمة البحث
      return route.name.toLowerCase().startsWith(term);
      // إذا كنت تريد تطابقاً جزئياً في أي مكان: route.name.toLowerCase().includes(term);
    });
  }

  // 🚀 دالة التنقل عند النقر
  goToRoute(path: string) {
    // استخدم خدمة Router للتنقل إلى المسار المحدد
    this.router.navigate([path]);

    // مسح حقل البحث وإخفاء قائمة النتائج بعد التنقل
    this.searchTerm = '';
    this.filteredRoutes = [];
  }





}
