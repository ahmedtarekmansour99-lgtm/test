import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-service',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule,NgIf,],
  templateUrl: './service.html',
  styleUrl: './service.css',
})
export class Service {
[x: string]: any;
userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      // الاسم: إجباري + حروف ومسافات فقط
      name: ['', [
        Validators.required,
        Validators.pattern(/^[\u0600-\u06FFa-zA-Z ]+$/)
      ]],

      // العنوان: إجباري
      address: ['', Validators.required],

      // 🚨 تعديل 1: التليفون أصبح إجباري (required) بالإضافة إلى pattern (أرقام فقط)
      phone: ['', [
        Validators.required, // 👈 أصبح إجباري
        Validators.pattern(/^[0-9]+$/)
      ]],

      // 🚨 تعديل 2: السن (اختياري) بحد أقصى 99
      age: ['', Validators.max(120)] // 👈 الحد الأقصى 120
    });
  }

  saveData() {
    if (this.userForm.valid) {
      alert('تم حفظ البيانات: ' + JSON.stringify(this.userForm.value));
    }
  }


inputtext:any=''


onsubmit(){

console.log(this.inputtext)


}





}



















