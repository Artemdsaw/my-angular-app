import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router'; 
import { PhoneService } from '../shared/services/phone.service';
import { Phone } from '../shared/models/phone.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterModule], // RouterModule потрібен для посилання "Назад"
  templateUrl: './item-details.html',
  styleUrl: './item-details.css'
})
export class ItemDetails implements OnInit {

  phone: Phone | undefined;

  constructor(
    private route: ActivatedRoute, // Дозволяє читати параметри URL
    private phoneService: PhoneService // Дозволяє отримати дані
  ) { }

  ngOnInit(): void {
    // Отримуємо 'id' з URL (наприклад, /items/1 -> id = 1)
    // Number(...) перетворює рядок "1" в число 1
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      // Просимо сервіс дати нам телефон з цим ID
      this.phoneService.getPhoneById(id).subscribe(data => {
        this.phone = data;
      });
    }
  }
}