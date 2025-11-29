import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemCard } from './item-card';
import { provideRouter } from '@angular/router'; // Замість RouterTestingModule
import { By } from '@angular/platform-browser';
import { Phone } from '../shared/models/phone.model';
import { TruncatePipe } from '../shared/pipes/truncate.pipe';
import { HighlightDirective } from '../shared/directives/highlight.directive';

describe('ItemCard', () => {
  let component: ItemCard;
  let fixture: ComponentFixture<ItemCard>;

  const mockPhone: Phone = {
    id: 1, brand: 'Apple', model: 'Test Phone', description: 'Desc', 
    price: 999, imageUrl: 'img.jpg', isAvailable: true, ram: 6, storage: 128
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemCard, TruncatePipe, HighlightDirective],
      providers: [provideRouter([])] 
    }).compileComponents();

    fixture = TestBed.createComponent(ItemCard);
    component = fixture.componentInstance;
    component.phone = mockPhone; 
    fixture.detectChanges();
  });

  it('повинен відображати назву телефону', () => {
    const h3 = fixture.debugElement.query(By.css('h3')).nativeElement;
    expect(h3.textContent).toContain('Apple Test Phone');
  });

  it('повинен додавати клас out-of-stock, якщо товару немає', () => {
    component.phone = { ...mockPhone, isAvailable: false };
    fixture.detectChanges(); 

    const card = fixture.debugElement.query(By.css('.card-container'));
    expect(card.nativeElement.classList).toContain('out-of-stock');
  });
});