import { Component } from '@angular/core';
import { BookingApiService, BookingRequest } from '../../services/booking-api.service';

@Component({
  selector: 'app-booking-section',
  standalone: true,
  templateUrl: './booking-section.component.html'
})
export class BookingSectionComponent {
  submitting = false;
  feedback = '';
  feedbackError = false;

  constructor(private readonly bookingApi: BookingApiService) {}

  submitBooking(event: Event): void {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (this.submitting) return;

    const form = event.currentTarget as HTMLFormElement;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const request: BookingRequest = {
      name: this.value(data, 'name'),
      venue: this.value(data, 'venue'),
      city: this.value(data, 'city'),
      date: this.value(data, 'date'),
      eventType: this.value(data, 'eventType'),
      setLength: this.value(data, 'setLength'),
      budget: this.value(data, 'budget'),
      phone: this.value(data, 'phone'),
      notes: this.value(data, 'notes')
    };

    this.submitting = true;
    this.feedback = '';
    this.bookingApi.createBooking(request).subscribe({
      next: response => {
        this.feedbackError = false;
        this.feedback = `Thank you! Your booking inquiry has been received. Reference: ${response.id}`;
        form.reset();
        this.submitting = false;
      },
      error: error => {
        this.feedbackError = true;
        this.feedback = error?.error?.message || 'Unable to submit your inquiry. Please try again.';
        this.submitting = false;
      }
    });
  }

  private value(data: FormData, key: string): string {
    return String(data.get(key) ?? '').trim();
  }
}
