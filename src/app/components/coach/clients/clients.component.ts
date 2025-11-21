import { Component } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-coach-clients',
  standalone: false,
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class CoachClientsComponent {
  afficherDonnees(clientId: number): void {
    Swal.fire({
      title: 'Afficher donner',
      html: `
        <div class="text-start">
          <p><strong>ID Client:</strong> ${clientId}</p>
          <p><strong>Nom:</strong> Nom Client</p>
          <p><strong>CIN:</strong> AB123456</p>
          <p><strong>Email:</strong> client@example.com</p>
          <p><strong>Téléphone:</strong> +212600000000</p>
          <p><strong>Séances:</strong> 0</p>
          <p><strong>Statut:</strong> <span class="badge bg-success">Actif</span></p>
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Fermer',
      confirmButtonColor: '#0d6efd'
    });
  }

  modifierDonnees(clientId: number): void {
    Swal.fire({
      title: 'Modifier donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Nom</label>
          <input id="swal-name" class="swal2-input" value="Nom Client" placeholder="Nom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">CIN</label>
          <input id="swal-cin" class="swal2-input" value="AB123456" placeholder="CIN">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Email</label>
          <input id="swal-email" type="email" class="swal2-input" value="client@example.com" placeholder="Email">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Téléphone</label>
          <input id="swal-phone" class="swal2-input" value="+212600000000" placeholder="Téléphone">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Statut</label>
          <select id="swal-status" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="Actif" selected>Actif</option>
            <option value="Inactif">Inactif</option>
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
          name: (document.getElementById('swal-name') as HTMLInputElement).value,
          cin: (document.getElementById('swal-cin') as HTMLInputElement).value,
          email: (document.getElementById('swal-email') as HTMLInputElement).value,
          phone: (document.getElementById('swal-phone') as HTMLInputElement).value,
          status: (document.getElementById('swal-status') as HTMLSelectElement).value
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        Swal.fire('Modifié!', 'Les données ont été modifiées avec succès.', 'success');
      }
    });
  }
}

