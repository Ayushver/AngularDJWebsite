import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface BookingRow {
  id: string; name: string; venue: string; city: string; date: string;
  eventType: string; setLength?: string; phone: string; status: string; createdAt: string;
}

@Component({
  selector: 'app-admin-page', standalone: true, imports: [CommonModule, FormsModule],
  template: `
    <main class="admin-shell">
      <header class="admin-head"><a href="/" class="admin-brand">DJ RINK <span>BOOKINGS</span></a><button *ngIf="authenticated" class="btn btn--ghost" type="button" (click)="logout()">Log out</button></header>
      <section class="admin-card">
        <h1>Booking inquiries</h1><p>Sign in to view booking requests.</p>
        <form *ngIf="!authenticated" (ngSubmit)="login()" class="admin-login">
          <label>Admin username<input name="username" [(ngModel)]="username" required autocomplete="username"></label>
          <label>Password<input name="password" [(ngModel)]="password" type="password" required autocomplete="current-password"></label>
          <button class="btn btn--primary" type="submit" [disabled]="loading">Sign in</button>
        </form>
        <p class="admin-error" *ngIf="error">{{ error }}</p><p *ngIf="loading">Loading bookings...</p>
        <ng-container *ngIf="authenticated">
          <p>{{ bookings.length }} booking(s) received</p>
          <div class="admin-table-wrap"><table class="admin-table">
            <thead><tr><th>Date</th><th>Name / Phone</th><th>Venue</th><th>City</th><th>Event</th><th>Status</th></tr></thead>
            <tbody><tr *ngFor="let b of bookings"><td>{{ b.date }}</td><td>{{ b.name }}<small>{{ b.phone }}</small></td><td>{{ b.venue }}</td><td>{{ b.city }}</td><td>{{ b.eventType }}<small>{{ b.setLength || '' }}</small></td><td>{{ b.status }}</td></tr><tr *ngIf="bookings.length===0"><td colspan="6">No bookings found.</td></tr></tbody>
          </table></div>
          <button class="btn btn--ghost" type="button" (click)="loadBookings()">Refresh</button>
        </ng-container>
      </section>
    </main>`,
  styles: [`.admin-shell{min-height:100vh;padding:28px;background:#101014;color:#f7f4f0;font-family:Arial,sans-serif}.admin-head{display:flex;justify-content:space-between;align-items:center;max-width:1100px;margin:0 auto 36px}.admin-brand{color:inherit;text-decoration:none;font-weight:800;letter-spacing:2px}.admin-brand span{color:#d7a84b;font-size:12px;margin-left:8px}.admin-card{max-width:1100px;margin:auto;padding:28px;background:#1b1b22;border:1px solid #393943;border-radius:14px}.admin-login{display:grid;gap:14px;max-width:360px}.admin-login label{display:grid;gap:6px}.admin-login input{padding:12px;border-radius:7px;border:1px solid #555;background:#101014;color:white}.admin-table-wrap{overflow:auto;margin:20px 0}.admin-table{width:100%;border-collapse:collapse;min-width:680px}.admin-table th,.admin-table td{text-align:left;padding:12px;border-bottom:1px solid #383840}.admin-table small{display:block;color:#aaa;margin-top:4px}.admin-error{color:#ff8a8a}`]
})
export class AdminPageComponent {
  username = ''; password = ''; bookings: BookingRow[] = [];
  authenticated = false; loading = false; error = ''; private authHeader = '';

  constructor(private readonly http: HttpClient) {}

  login(): void {
    this.authHeader = 'Basic ' + btoa(this.username + ':' + this.password);
    this.password = '';
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true; this.error = '';
    const headers = new HttpHeaders({ Authorization: this.authHeader });
    this.http.get<BookingRow[]>('http://localhost:8080/api/admin/bookings', { headers }).subscribe({
      next: rows => { this.bookings = rows; this.authenticated = true; this.loading = false; },
      error: err => { this.loading = false; this.authenticated = false; this.error = err.status === 401 ? 'Invalid admin username or password.' : 'Could not load bookings. Check the backend connection.'; }
    });
  }

  logout(): void {
    this.authenticated = false; this.bookings = []; this.username = ''; this.password = ''; this.authHeader = '';
  }
}
