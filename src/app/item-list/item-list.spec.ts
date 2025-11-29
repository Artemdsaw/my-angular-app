import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemList } from './item-list';
import { PhoneService } from '../shared/services/phone.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { Phone } from '../shared/models/phone.model';
import { FormsModule } from '@angular/forms';

describe('ItemList Integration', () => {
  let component: ItemList;
  let fixture: ComponentFixture<ItemList>;
  let phoneService: PhoneService;

  const mockPhones: Phone[] = [
    { id: 1, brand: 'A', model: '1', description: '', price: 10, imageUrl: '', isAvailable: true, ram: 2, storage: 16 },
    { id: 2, brand: 'B', model: '2', description: '', price: 20, imageUrl: '', isAvailable: true, ram: 2, storage: 16 }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemList, HttpClientTestingModule, RouterTestingModule, FormsModule],
      providers: [PhoneService]
    }).compileComponents();

    fixture = TestBed.createComponent(ItemList);
    component = fixture.componentInstance;
    phoneService = TestBed.inject(PhoneService);

    spyOn(phoneService, 'getPhonesStream').and.returnValue(of(mockPhones)); 
    spyOn(phoneService, 'searchPhones').and.callFake(() => {});

    fixture.detectChanges(); 
  });

  it('повинен завантажити телефони і відобразити картки', () => {
    expect(component.phones$).toBeTruthy();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('app-item-card');
    
    expect(cards.length).toBe(2);
  });
});