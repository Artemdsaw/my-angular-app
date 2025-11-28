import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PhoneService } from '../shared/services/phone.service';
import { Phone } from '../shared/models/phone.model';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule], 
  templateUrl: './item-form.html',
  styleUrl: './item-form.css'
})
export class ItemForm {

  phoneForm: FormGroup;
  
  constructor(
    private phoneService: PhoneService,
    private router: Router
  ) {
   
    this.phoneForm = new FormGroup({
      brand: new FormControl('', [Validators.required, Validators.minLength(2)]),
      model: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required, Validators.minLength(10)]),
      price: new FormControl(0, [Validators.required, Validators.min(1)]),
      imageUrl: new FormControl('', [Validators.required]),
      ram: new FormControl(0, [Validators.required, Validators.min(1)]),
      storage: new FormControl(0, [Validators.required, Validators.min(1)]),
      isAvailable: new FormControl(true) 
    });
  }

  onSubmit(): void {
    if (this.phoneForm.valid) {

      const newPhone: Phone = this.phoneForm.value;
      this.phoneService.addPhone(newPhone);
      console.log('Створено телефон:', newPhone);
      this.router.navigate(['/items']);
    } else {

      this.phoneForm.markAllAsTouched();
    }
  }
}