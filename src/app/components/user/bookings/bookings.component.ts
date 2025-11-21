import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { AuthService } from '../../../services/auth.service';
import { Session } from '../../../models/session.model';

@Component({
  selector: 'app-user-bookings',
  standalone: false,
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.scss'
})
export class UserBookingsComponent implements OnInit {
  bookings: Session[] = [];

  constructor(
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    this.dataService.getSessions().subscribe(sessions => {
      this.bookings = sessions.filter(s => s.userId === user?.id);
    });
  }

  viewDetails(booking: Session): void {
    alert(`Détails de la réservation:\n\nDiscipline: ${booking.discipline}\nCoach: ${booking.coachName}\nDate: ${new Date(booking.date).toLocaleDateString('fr-FR')}\nHeure: ${booking.startTime} - ${booking.endTime}`);
  }

  cancelBooking(booking: Session): void {
    if (confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
      // In a real app, you would call a service to cancel the booking
      this.dataService.bookSession(booking.id, '', '').subscribe(() => {
        alert('Réservation annulée avec succès');
        this.ngOnInit(); // Reload bookings
      });
    }
  }
}

