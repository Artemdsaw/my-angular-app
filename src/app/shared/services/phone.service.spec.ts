import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { PhoneService } from './phone.service';
import { Phone } from '../models/phone.model';

describe('PhoneService', () => {
  let service: PhoneService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PhoneService,
        provideHttpClient(),        
        provideHttpClientTesting()  
      ]
    });
    service = TestBed.inject(PhoneService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); 
  });

  it('повинен отримати список телефонів (GET)', () => {
    const dummyPhones: Phone[] = [
      { id: 1, brand: 'Test', model: 'Model 1', description: '', price: 100, imageUrl: '', isAvailable: true, ram: 4, storage: 64 },
      { id: 2, brand: 'Test', model: 'Model 2', description: '', price: 200, imageUrl: '', isAvailable: false, ram: 8, storage: 128 }
    ];

    service.getPhones().subscribe(phones => {
      expect(phones.length).toBe(2);
      expect(phones).toEqual(dummyPhones);
    });

   
    const req = httpMock.expectOne('phones'); 
    expect(req.request.method).toBe('GET');

    
    req.flush(dummyPhones);
  });
});