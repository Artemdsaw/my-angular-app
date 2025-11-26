import { Injectable } from '@angular/core';
import { Phone } from '../models/phone.model';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PhoneService {

  private apiUrl = 'phones';

  private phonesSubject = new BehaviorSubject<Phone[]>([]);

  constructor(private http: HttpClient) { }


  getPhones(): Observable<Phone[]> {
    return this.http.get<Phone[]>(this.apiUrl).pipe(
      tap(phones => this.phonesSubject.next(phones)), 
      catchError(this.handleError<Phone[]>('getPhones', [])) 
    );
  }

  getPhonesStream(): Observable<Phone[]> {
    return this.phonesSubject.asObservable();
  }

  getPhoneById(id: number): Observable<Phone> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Phone>(url).pipe(
      catchError(this.handleError<Phone>(`getPhoneById id=${id}`))
    );
  }


  addPhone(phone: Phone): void {
    if (phone.id === 0) {
      const { id, ...phoneWithoutId } = phone;
      phone = phoneWithoutId as Phone;
    }

    this.http.post<Phone>(this.apiUrl, phone).pipe(
      catchError(this.handleError<Phone>('addPhone'))
    ).subscribe(newPhone => {
      if (newPhone) {
        const currentPhones = this.phonesSubject.value;
        this.phonesSubject.next([...currentPhones, newPhone]);
      }
    });
  }

  searchPhones(term: string): void {
    const trimmedTerm = term.trim();
    
    if (!trimmedTerm) {
      this.getPhones().subscribe();
      return;
    }


    this.http.get<Phone[]>(`${this.apiUrl}?q=${trimmedTerm}`).pipe(
      tap(filteredPhones => this.phonesSubject.next(filteredPhones)),
      catchError(this.handleError<Phone[]>('searchPhones', []))
    ).subscribe();
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed: ${error.message}`); 
      return of(result as T);
    };
  }
}