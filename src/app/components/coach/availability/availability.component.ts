import { Component } from '@angular/core';

@Component({
  selector: 'app-coach-availability',
  standalone: false,
  templateUrl: './availability.component.html',
  styleUrl: './availability.component.scss'
})
export class CoachAvailabilityComponent {
  saveAvailability(): void {
    // Collect all checkbox values
    const availability: any = {};
    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
    
    days.forEach(day => {
      availability[day] = {
        morning: (document.getElementById(`morning-${day}`) as HTMLInputElement)?.checked || false,
        afternoon: (document.getElementById(`afternoon-${day}`) as HTMLInputElement)?.checked || false,
        evening: (document.getElementById(`evening-${day}`) as HTMLInputElement)?.checked || false
      };
    });

    // In a real app, you would save this to a service
    console.log('Saving availability:', availability);
    alert('Disponibilités enregistrées avec succès!');
  }
}

