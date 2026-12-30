import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BookingRequest {
  name: string;
  venue: string;
  city: string;
  date: string;
  eventType: string;
  setLength: string;
  budget: string;
  phone: string;
  notes: string;
}

export interface BookingResponse {
  message: string;
  id: string;
  status: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class BookingApiService {
  private readonly apiUrl = 'http://localhost:8080/api';

  constructor(private readonly http: HttpClient) {}

  createBooking(payload: BookingRequest): Observable<BookingResponse> {
    return this.http.post<BookingResponse>(`${this.apiUrl}/bookings`, payload);
  }
}
