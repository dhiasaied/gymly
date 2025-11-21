import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { AuthService } from '../../../services/auth.service';
import { Session } from '../../../models/session.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-coach-sessions',
  standalone: false,
  templateUrl: './sessions.component.html',
  styleUrl: './sessions.component.scss'
})
export class CoachSessionsComponent implements OnInit {
  sessions: Session[] = [];

  constructor(
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const coach = this.authService.getCurrentUser();
    if (coach) {
      this.dataService.getSessionsByCoach(coach.id).subscribe(sess => this.sessions = sess);
    }
  }

  afficherDonnees(session: Session): void {
    Swal.fire({
      title: 'Afficher donner',
      html: `
        <div class="text-start">
          <p><strong>ID:</strong> ${session.id}</p>
          <p><strong>Discipline:</strong> ${session.discipline}</p>
          <p><strong>Type:</strong> ${session.type}</p>
          <p><strong>Date:</strong> ${new Date(session.date).toLocaleDateString('fr-FR')}</p>
          <p><strong>Heure début:</strong> ${session.startTime}</p>
          <p><strong>Heure fin:</strong> ${session.endTime}</p>
          <p><strong>Coach:</strong> ${session.coachName}</p>
          <p><strong>Client:</strong> ${session.userName || 'Aucun'}</p>
          <p><strong>Réservé:</strong> <span class="badge ${session.isBooked ? 'bg-success' : 'bg-secondary'}">${session.isBooked ? 'Oui' : 'Non'}</span></p>
          ${session.capacity ? `<p><strong>Capacité:</strong> ${session.capacity}</p>` : ''}
          ${session.bookedCount !== undefined ? `<p><strong>Réservations:</strong> ${session.bookedCount}</p>` : ''}
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Fermer',
      confirmButtonColor: '#0d6efd'
    });
  }

  modifierDonnees(session: Session): void {
    Swal.fire({
      title: 'Modifier donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Discipline</label>
          <input id="swal-discipline" class="swal2-input" value="${session.discipline}" placeholder="Discipline">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Type</label>
          <select id="swal-type" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="private" ${session.type === 'private' ? 'selected' : ''}>Privé</option>
            <option value="group" ${session.type === 'group' ? 'selected' : ''}>Groupe</option>
          </select>
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Date</label>
          <input id="swal-date" type="date" class="swal2-input" value="${new Date(session.date).toISOString().split('T')[0]}">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Heure début</label>
          <input id="swal-startTime" type="time" class="swal2-input" value="${session.startTime}">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Heure fin</label>
          <input id="swal-endTime" type="time" class="swal2-input" value="${session.endTime}">
          
          ${session.type === 'group' ? `
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Capacité</label>
          <input id="swal-capacity" type="number" class="swal2-input" value="${session.capacity || ''}" placeholder="Capacité">
          ` : ''}
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Enregistrer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#0d6efd',
      cancelButtonColor: '#6c757d',
      width: '600px',
      preConfirm: () => {
        return {
          discipline: (document.getElementById('swal-discipline') as HTMLInputElement).value,
          type: (document.getElementById('swal-type') as HTMLSelectElement).value,
          date: (document.getElementById('swal-date') as HTMLInputElement).value,
          startTime: (document.getElementById('swal-startTime') as HTMLInputElement).value,
          endTime: (document.getElementById('swal-endTime') as HTMLInputElement).value,
          capacity: session.type === 'group' ? (document.getElementById('swal-capacity') as HTMLInputElement)?.value : undefined
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        Swal.fire('Modifié!', 'Les données ont été modifiées avec succès.', 'success');
      }
    });
  }

  ajouterDonnees(): void {
    Swal.fire({
      title: 'Ajouter donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Discipline</label>
          <input id="swal-discipline" class="swal2-input" placeholder="Discipline">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Type</label>
          <select id="swal-type" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="private">Privé</option>
            <option value="group">Groupe</option>
          </select>
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Date</label>
          <input id="swal-date" type="date" class="swal2-input">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Heure début</label>
          <input id="swal-startTime" type="time" class="swal2-input">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Heure fin</label>
          <input id="swal-endTime" type="time" class="swal2-input">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Capacité (pour groupe)</label>
          <input id="swal-capacity" type="number" class="swal2-input" placeholder="Capacité">
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Ajouter',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#0d6efd',
      cancelButtonColor: '#6c757d',
      width: '600px',
      preConfirm: () => {
        return {
          discipline: (document.getElementById('swal-discipline') as HTMLInputElement).value,
          type: (document.getElementById('swal-type') as HTMLSelectElement).value,
          date: (document.getElementById('swal-date') as HTMLInputElement).value,
          startTime: (document.getElementById('swal-startTime') as HTMLInputElement).value,
          endTime: (document.getElementById('swal-endTime') as HTMLInputElement).value,
          capacity: (document.getElementById('swal-capacity') as HTMLInputElement).value
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        Swal.fire('Ajouté!', 'Les données ont été ajoutées avec succès.', 'success');
      }
    });
  }

  editSession(session: Session): void {
    this.modifierDonnees(session);
  }

  deleteSession(session: Session): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette séance ?')) {
      alert(`Séance ${session.id} supprimée`);
    }
  }
}

