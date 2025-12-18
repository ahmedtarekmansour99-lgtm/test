import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router, RouterLinkActive } from '@angular/router';
import { About } from './about/about';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';
import { Page1 } from "./page1/page1";

interface AppPage {
  id: number;
  name: string;
  link: string;
  description: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, CommonModule, NgFor, RouterLinkActive],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('app');

  // حقن الراوتر عشان نقدر ننقل المستخدم للصفحة
  private router = inject(Router);

  // ==========================================================
  // 2. الـ Signals (قائمة صفحات المشروع)
  // ==========================================================

  // سجل هنا كل الكمبونانتس/الصفحات اللي في مشروعك
  private appPages = signal<AppPage[]>([
    { id: 1, name: 'الرئيسية (Home)', link: '/home', description: 'الصفحة الرئيسية للموقع' },
    { id: 2, name: 'من نحن (About)', link: '/about', description: 'معلومات عن الشركة والفريق' },
    { id: 3, name: 'العملاء (Customers)', link: '/customer', description: 'قائمة العملاء وإدارة الحسابات' },
    { id: 4, name: 'الصفحة الأولى (Page 1)', link: '/page1', description: 'صفحة تجريبية فرعية' },
    // ضيف أي صفحة تانية عندك هنا
  ]);

  // كلمة البحث
  searchQuery = signal<string>('');


  // ==========================================================
  // 3. الـ Computed (منطق الفلترة)
  // ==========================================================

  // تصفية الصفحات بناءً على الاسم أو الوصف
  filteredPages = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const pages = this.appPages();

    // لو مفيش بحث، ممكن نرجع مصفوفة فاضية عشان منزحمش الشاشة
    // أو نرجع كل الصفحات لو تحب تظهرهم كلهم كقائمة مقترحة
    if (!query) {
      return [];
    }

    return pages.filter(page =>
      page.name.toLowerCase().includes(query) ||
      page.description.toLowerCase().includes(query)
    );
  });


  // ==========================================================
  // 4. الوظائف (Methods)
  // ==========================================================

  onSearchInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.searchQuery.set(inputElement.value);
  }

  /**
   * دالة التنقل: لما اليوزر يختار صفحة من النتايج
   */
  navigateToPage(page: AppPage): void {
    console.log('جاري الذهاب إلى:', page.name);

    // 1. التوجيه للصفحة باستخدام الراوتر
    this.router.navigate([page.link]);

    // 2. تصفير البحث عشان القائمة تختفي بعد الاختيار
    this.searchQuery.set('');
  }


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


 // constructor(private router: Router) { }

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
