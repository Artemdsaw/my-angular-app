import { Injectable } from '@angular/core';
import { Phone } from '../models/phone.model';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PhoneService {

  private phones: Phone[] = [
    {
      id: 1,
      brand: 'Apple',
      model: 'iPhone 14 Pro',
      description: 'Флагман від Apple з потужним чіпом A16 Bionic та інноваційним "Dynamic Island".',
      price: 999,
      imageUrl: '/images/iphone-14-pro.png',
      isAvailable: true,
      ram: 6,
      storage: 256
    },
    {
      id: 2,
      brand: 'Samsung',
      model: 'Galaxy S23 Ultra',
      description: 'Преміальний Android-смартфон з неймовірною 200МП камерою та вбудованим стилусом S Pen.',
      price: 899,
      imageUrl: '/images/galaxy-s23-ultra.png',
      isAvailable: false,
      ram: 8,
      storage: 128
    },
    {
      id: 3,
      brand: 'Google',
      model: 'Pixel 7',
      description: 'Смартфон від Google, що працює на чистому Android та пропонує найкращі AI-функції камери.',
      price: 699,
      imageUrl: '/images/pixel-7.png',
      isAvailable: true,
      ram: 8,
      storage: 128
    }
  ];

   phonesSubject = new BehaviorSubject<Phone[]>(this.phones);

  constructor() { }

  getPhones(): Observable<Phone[]> {
    return of(this.phones); 
  }

  getPhonesStream(): Observable<Phone[]> {
      return this.phonesSubject.asObservable();
  }

  getPhoneById(id: number): Observable<Phone | undefined> {
    const phone = this.phones.find(p => p.id === id);
    return of(phone);
  }

  searchPhones(term: string): void {
    const lowercaseTerm = term.toLowerCase();
    const filtered = this.phones.filter(phone => 
      phone.brand.toLowerCase().includes(lowercaseTerm) || 
      phone.model.toLowerCase().includes(lowercaseTerm)
    );
   
    this.phonesSubject.next(filtered);
  }
  addPhone(phone: Phone): void {
    
    const maxId = this.phones.length > 0 ? Math.max(...this.phones.map(p => p.id)) : 0;
    phone.id = maxId + 1;
    
    this.phones.push(phone);
    
    this.phonesSubject.next(this.phones);
  }
}