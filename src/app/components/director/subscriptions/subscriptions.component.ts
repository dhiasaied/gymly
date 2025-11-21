import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { Subscription } from '../../../models/subscription.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-director-subscriptions',
  standalone: false,
  templateUrl: './subscriptions.component.html',
  styleUrl: './subscriptions.component.scss'
})
export class DirectorSubscriptionsComponent implements OnInit {
  subscriptions: Subscription[] = [];
  loading: boolean = true;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadSubscriptions();
  }

  loadSubscriptions(): void {
    this.dataService.getSubscriptions().subscribe(subs => {
      this.subscriptions = subs;
      this.loading = false;
    });
  }

  afficherDonnees(sub: Subscription): void {
    Swal.fire({
      title: 'Afficher donner',
      html: `
        <div class="text-start">
          <p><strong>Numéro:</strong> ${sub.subscriptionNumber}</p>
          <p><strong>Type:</strong> ${sub.type}</p>
          <p><strong>Discipline:</strong> ${sub.discipline}</p>
          <p><strong>Prix:</strong> ${sub.price} MAD</p>
          <p><strong>Date début:</strong> ${new Date(sub.startDate).toLocaleDateString('fr-FR')}</p>
          <p><strong>Date fin:</strong> ${new Date(sub.endDate).toLocaleDateString('fr-FR')}</p>
          <p><strong>Durée:</strong> ${sub.duration} mois</p>
          <p><strong>Code:</strong> ${sub.code}</p>
          <p><strong>Reçu:</strong> ${sub.receipt}</p>
          <p><strong>Statut:</strong> <span class="badge ${sub.isActive ? 'bg-success' : 'bg-danger'}">${sub.isActive ? 'Actif' : 'Inactif'}</span></p>
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Fermer',
      confirmButtonColor: '#0d6efd'
    });
  }

  modifierDonnees(sub: Subscription): void {
    Swal.fire({
      title: 'Modifier donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Numéro d'abonnement</label>
          <input id="swal-subscriptionNumber" class="swal2-input" value="${sub.subscriptionNumber}" placeholder="Numéro d'abonnement">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Type</label>
          <select id="swal-type" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="1 mois" ${sub.type === '1 mois' ? 'selected' : ''}>1 mois</option>
            <option value="3 mois" ${sub.type === '3 mois' ? 'selected' : ''}>3 mois</option>
            <option value="6 mois" ${sub.type === '6 mois' ? 'selected' : ''}>6 mois</option>
            <option value="1 an" ${sub.type === '1 an' ? 'selected' : ''}>1 an</option>
          </select>
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Discipline</label>
          <select id="swal-discipline" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="Zumba" ${sub.discipline === 'Zumba' ? 'selected' : ''}>Zumba</option>
            <option value="Aérobic" ${sub.discipline === 'Aérobic' ? 'selected' : ''}>Aérobic</option>
            <option value="Fitness" ${sub.discipline === 'Fitness' ? 'selected' : ''}>Fitness</option>
            <option value="Autre" ${sub.discipline === 'Autre' ? 'selected' : ''}>Autre</option>
          </select>
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Prix (MAD)</label>
          <input id="swal-price" type="number" class="swal2-input" value="${sub.price}" placeholder="Prix">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Date début</label>
          <input id="swal-startDate" type="date" class="swal2-input" value="${new Date(sub.startDate).toISOString().split('T')[0]}">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Date fin</label>
          <input id="swal-endDate" type="date" class="swal2-input" value="${new Date(sub.endDate).toISOString().split('T')[0]}">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Code</label>
          <input id="swal-code" class="swal2-input" value="${sub.code}" placeholder="Code">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Reçu</label>
          <input id="swal-receipt" class="swal2-input" value="${sub.receipt}" placeholder="Reçu">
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
          subscriptionNumber: (document.getElementById('swal-subscriptionNumber') as HTMLInputElement).value,
          type: (document.getElementById('swal-type') as HTMLSelectElement).value,
          discipline: (document.getElementById('swal-discipline') as HTMLSelectElement).value,
          price: parseFloat((document.getElementById('swal-price') as HTMLInputElement).value),
          startDate: (document.getElementById('swal-startDate') as HTMLInputElement).value,
          endDate: (document.getElementById('swal-endDate') as HTMLInputElement).value,
          code: (document.getElementById('swal-code') as HTMLInputElement).value,
          receipt: (document.getElementById('swal-receipt') as HTMLInputElement).value
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        // Here you would typically update the subscription via your service
        Swal.fire('Modifié!', 'Les données ont été modifiées avec succès.', 'success');
        // Optionally reload subscriptions
        // this.loadSubscriptions();
      }
    });
  }

  ajouterDonnees(): void {
    Swal.fire({
      title: 'Ajouter donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Numéro d'abonnement</label>
          <input id="swal-subscriptionNumber" class="swal2-input" placeholder="Numéro d'abonnement">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Type</label>
          <select id="swal-type" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="1 mois">1 mois</option>
            <option value="3 mois">3 mois</option>
            <option value="6 mois">6 mois</option>
            <option value="1 an">1 an</option>
          </select>
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Discipline</label>
          <select id="swal-discipline" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="Zumba">Zumba</option>
            <option value="Aérobic">Aérobic</option>
            <option value="Fitness">Fitness</option>
            <option value="Autre">Autre</option>
          </select>
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Prix (MAD)</label>
          <input id="swal-price" type="number" class="swal2-input" placeholder="Prix">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Date début</label>
          <input id="swal-startDate" type="date" class="swal2-input">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Date fin</label>
          <input id="swal-endDate" type="date" class="swal2-input">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Code</label>
          <input id="swal-code" class="swal2-input" placeholder="Code">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Reçu</label>
          <input id="swal-receipt" class="swal2-input" placeholder="Reçu">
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
          subscriptionNumber: (document.getElementById('swal-subscriptionNumber') as HTMLInputElement).value,
          type: (document.getElementById('swal-type') as HTMLSelectElement).value,
          discipline: (document.getElementById('swal-discipline') as HTMLSelectElement).value,
          price: parseFloat((document.getElementById('swal-price') as HTMLInputElement).value),
          startDate: (document.getElementById('swal-startDate') as HTMLInputElement).value,
          endDate: (document.getElementById('swal-endDate') as HTMLInputElement).value,
          code: (document.getElementById('swal-code') as HTMLInputElement).value,
          receipt: (document.getElementById('swal-receipt') as HTMLInputElement).value
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        // Here you would typically create the subscription via your service
        Swal.fire('Ajouté!', 'Les données ont été ajoutées avec succès.', 'success');
        // Optionally reload subscriptions
        // this.loadSubscriptions();
      }
    });
  }
}

