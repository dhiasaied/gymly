import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { DataService } from '../../../services/data.service';
import { User } from '../../../models/user.model';
import Swal from 'sweetalert2';

interface CoachWithStats extends User {
  sessionsCount: number;
  clientsCount: number;
  disciplines: string[];
  rating: number;
}

@Component({
  selector: 'app-director-coaches',
  standalone: false,
  templateUrl: './coaches.component.html',
  styleUrl: './coaches.component.scss'
})
export class DirectorCoachesComponent implements OnInit {
  coaches: CoachWithStats[] = [];
  loading: boolean = true;

  constructor(
    private authService: AuthService,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.loadCoaches();
  }

  loadCoaches(): void {
    this.loading = true;
    this.authService.getCoaches().subscribe(coaches => {
      if (coaches.length === 0) {
        this.coaches = [];
        this.loading = false;
        return;
      }

      const coachesWithStats: CoachWithStats[] = coaches.map(coach => ({
        ...coach,
        sessionsCount: 0,
        clientsCount: 0,
        disciplines: [],
        rating: 0
      }));

      let completed = 0;
      const total = coaches.length * 3; // 3 async calls per coach

      coachesWithStats.forEach((coachWithStats, index) => {
        // Get sessions count
        this.dataService.getCoachSessionsCount(coachWithStats.id).subscribe(count => {
          coachWithStats.sessionsCount = count;
          completed++;
          if (completed === total) {
            this.coaches = coachesWithStats;
            this.loading = false;
          }
        });

        // Get clients count
        this.dataService.getCoachClientsCount(coachWithStats.id).subscribe(count => {
          coachWithStats.clientsCount = count;
          completed++;
          if (completed === total) {
            this.coaches = coachesWithStats;
            this.loading = false;
          }
        });

        // Get disciplines
        this.dataService.getCoachDisciplines(coachWithStats.id).subscribe(disciplines => {
          coachWithStats.disciplines = disciplines;
          completed++;
          if (completed === total) {
            this.coaches = coachesWithStats;
            this.loading = false;
          }
        });
      });
    });
  }

  afficherDonnees(coach: CoachWithStats): void {
    Swal.fire({
      title: 'Afficher donner',
      html: `
        <div style="text-align: left;">
          <p><strong>Prénom:</strong> ${coach.firstName}</p>
          <p><strong>Nom:</strong> ${coach.lastName}</p>
          <p><strong>Email:</strong> ${coach.email}</p>
          <p><strong>Téléphone:</strong> ${coach.phone}</p>
          <p><strong>CIN:</strong> ${coach.cin}</p>
          <p><strong>Séances:</strong> ${coach.sessionsCount}</p>
          <p><strong>Clients:</strong> ${coach.clientsCount}</p>
          <p><strong>Disciplines:</strong> ${coach.disciplines.length > 0 ? coach.disciplines.join(', ') : 'Aucune'}</p>
          <p><strong>Note:</strong> ${coach.rating}/5</p>
          <p><strong>Date d'inscription:</strong> ${new Date(coach.createdAt).toLocaleDateString('fr-FR')}</p>
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Fermer',
      confirmButtonColor: '#0d6efd'
    });
  }

  modifierDonnees(coach: CoachWithStats): void {
    Swal.fire({
      title: 'Modifier donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Prénom</label>
          <input id="swal-firstName" class="swal2-input" value="${coach.firstName}" placeholder="Prénom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Nom</label>
          <input id="swal-lastName" class="swal2-input" value="${coach.lastName}" placeholder="Nom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Email</label>
          <input id="swal-email" type="email" class="swal2-input" value="${coach.email}" placeholder="Email">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Téléphone</label>
          <input id="swal-phone" class="swal2-input" value="${coach.phone}" placeholder="Téléphone">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">CIN</label>
          <input id="swal-cin" class="swal2-input" value="${coach.cin}" placeholder="CIN">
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
          firstName: (document.getElementById('swal-firstName') as HTMLInputElement).value,
          lastName: (document.getElementById('swal-lastName') as HTMLInputElement).value,
          email: (document.getElementById('swal-email') as HTMLInputElement).value,
          phone: (document.getElementById('swal-phone') as HTMLInputElement).value,
          cin: (document.getElementById('swal-cin') as HTMLInputElement).value
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        this.authService.updateCoach(coach.id, result.value).subscribe(updatedCoach => {
          Swal.fire('Modifié!', 'Les données ont été modifiées avec succès.', 'success');
          this.loadCoaches();
        });
      }
    });
  }

  deleteCoach(coach: CoachWithStats): void {
    Swal.fire({
      title: 'Êtes-vous sûr?',
      text: `Voulez-vous vraiment supprimer ${coach.firstName} ${coach.lastName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d'
    }).then((result) => {
      if (result.isConfirmed) {
        this.authService.deleteCoach(coach.id).subscribe(success => {
          if (success) {
            Swal.fire('Supprimé!', 'Le coach a été supprimé avec succès.', 'success');
            this.loadCoaches();
          } else {
            Swal.fire('Erreur!', 'Impossible de supprimer le coach.', 'error');
          }
        });
      }
    });
  }

  ajouterDonnees(): void {
    Swal.fire({
      title: 'Ajouter donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Prénom</label>
          <input id="swal-firstName" class="swal2-input" placeholder="Prénom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Nom</label>
          <input id="swal-lastName" class="swal2-input" placeholder="Nom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Email</label>
          <input id="swal-email" type="email" class="swal2-input" placeholder="Email">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Téléphone</label>
          <input id="swal-phone" class="swal2-input" placeholder="Téléphone">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">CIN</label>
          <input id="swal-cin" class="swal2-input" placeholder="CIN">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Mot de passe</label>
          <input id="swal-password" type="password" class="swal2-input" placeholder="Mot de passe">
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
        const firstName = (document.getElementById('swal-firstName') as HTMLInputElement).value;
        const lastName = (document.getElementById('swal-lastName') as HTMLInputElement).value;
        const email = (document.getElementById('swal-email') as HTMLInputElement).value;
        const phone = (document.getElementById('swal-phone') as HTMLInputElement).value;
        const cin = (document.getElementById('swal-cin') as HTMLInputElement).value;
        const password = (document.getElementById('swal-password') as HTMLInputElement).value;

        if (!firstName || !lastName || !email || !phone || !cin || !password) {
          Swal.showValidationMessage('Veuillez remplir tous les champs');
          return false;
        }

        return {
          firstName,
          lastName,
          email,
          phone,
          cin,
          password
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        this.authService.createCoach(result.value).subscribe(newCoach => {
          Swal.fire('Ajouté!', 'Les données ont été ajoutées avec succès.', 'success');
          this.loadCoaches();
        });
      }
    });
  }
}

