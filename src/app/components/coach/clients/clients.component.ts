import { Component } from '@angular/core';
import Swal from 'sweetalert2';

interface Client {
  id: number;
  firstName: string;
  lastName: string;
  cin: string;
  email: string;
  phone: string;
  sessions: number;
  status: string;
}

@Component({
  selector: 'app-coach-clients',
  standalone: false,
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class CoachClientsComponent {
  clients: Client[] = [
    {
      id: 1,
      firstName: 'Dhia Eddine',
      lastName: 'Saied',
      cin: 'AB123456',
      email: 'dhia.eddine.saied@example.com',
      phone: '+212612345678',
      sessions: 12,
      status: 'Actif'
    },
    {
      id: 2,
      firstName: 'Sara',
      lastName: 'Benali',
      cin: 'CD234567',
      email: 'sara.benali@example.com',
      phone: '+212623456789',
      sessions: 8,
      status: 'Actif'
    },
    {
      id: 3,
      firstName: 'Ahmed',
      lastName: 'Khadra',
      cin: 'EF345678',
      email: 'ahmed.khadra@example.com',
      phone: '+212634567890',
      sessions: 15,
      status: 'Actif'
    },
    {
      id: 4,
      firstName: 'Fatima',
      lastName: 'Alaoui',
      cin: 'GH456789',
      email: 'fatima.alaoui@example.com',
      phone: '+212645678901',
      sessions: 6,
      status: 'Actif'
    },
    {
      id: 5,
      firstName: 'Youssef',
      lastName: 'Idrissi',
      cin: 'IJ567890',
      email: 'youssef.idrissi@example.com',
      phone: '+212656789012',
      sessions: 10,
      status: 'Actif'
    }
  ];

  get totalClients(): number {
    return this.clients.length;
  }

  get activeClients(): number {
    return this.clients.filter(c => c.status === 'Actif').length;
  }

  get monthlySessions(): number {
    return this.clients.reduce((sum, c) => sum + c.sessions, 0);
  }

  afficherDonnees(clientId: number): void {
    const client = this.clients.find(c => c.id === clientId);
    if (!client) return;
    Swal.fire({
      title: 'Afficher donner',
      html: `
        <div class="text-start">
          <p><strong>ID Client:</strong> ${client.id}</p>
          <p><strong>Nom:</strong> ${client.firstName} ${client.lastName}</p>
          <p><strong>CIN:</strong> ${client.cin}</p>
          <p><strong>Email:</strong> ${client.email}</p>
          <p><strong>Téléphone:</strong> ${client.phone}</p>
          <p><strong>Séances:</strong> ${client.sessions}</p>
          <p><strong>Statut:</strong> <span class="badge bg-success">${client.status}</span></p>
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Fermer',
      confirmButtonColor: '#0d6efd'
    });
  }

  modifierDonnees(clientId: number): void {
    const client = this.clients.find(c => c.id === clientId);
    if (!client) return;

    Swal.fire({
      title: 'Modifier donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Prénom</label>
          <input id="swal-firstName" class="swal2-input" value="${client.firstName}" placeholder="Prénom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Nom</label>
          <input id="swal-lastName" class="swal2-input" value="${client.lastName}" placeholder="Nom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">CIN</label>
          <input id="swal-cin" class="swal2-input" value="${client.cin}" placeholder="CIN">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Email</label>
          <input id="swal-email" type="email" class="swal2-input" value="${client.email}" placeholder="Email">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Téléphone</label>
          <input id="swal-phone" class="swal2-input" value="${client.phone}" placeholder="Téléphone">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Statut</label>
          <select id="swal-status" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="Actif" ${client.status === 'Actif' ? 'selected' : ''}>Actif</option>
            <option value="Inactif" ${client.status === 'Inactif' ? 'selected' : ''}>Inactif</option>
          </select>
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
          cin: (document.getElementById('swal-cin') as HTMLInputElement).value,
          email: (document.getElementById('swal-email') as HTMLInputElement).value,
          phone: (document.getElementById('swal-phone') as HTMLInputElement).value,
          status: (document.getElementById('swal-status') as HTMLSelectElement).value
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        const clientIndex = this.clients.findIndex(c => c.id === clientId);
        if (clientIndex !== -1) {
          this.clients[clientIndex] = {
            ...this.clients[clientIndex],
            firstName: result.value.firstName,
            lastName: result.value.lastName,
            cin: result.value.cin,
            email: result.value.email,
            phone: result.value.phone,
            status: result.value.status
          };
        }
        Swal.fire('Modifié!', 'Les données ont été modifiées avec succès.', 'success');
      }
    });
  }
}

