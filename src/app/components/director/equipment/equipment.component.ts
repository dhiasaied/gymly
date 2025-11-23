import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { Equipment } from '../../../models/equipment.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-director-equipment',
  standalone: false,
  templateUrl: './equipment.component.html',
  styleUrl: './equipment.component.scss'
})
export class DirectorEquipmentComponent implements OnInit {
  equipment: Equipment[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getEquipment().subscribe(eq => this.equipment = eq);
  }

  getStatusLabel(status: string): string {
    const statusMap: { [key: string]: string } = {
      'available': 'Disponible',
      'maintenance': 'En maintenance',
      'out_of_order': 'Hors service'
    };
    return statusMap[status] || status;
  }

  getEquipmentIcon(item: Equipment): string {
    const name = item.name.toLowerCase();
    const type = item.type.toLowerCase();
    
    // Cardio equipment
    if (name.includes('tapis') || name.includes('course') || name.includes('treadmill')) {
      return 'bi-speedometer2';
    }
    if (name.includes('vélo') || name.includes('bike') || name.includes('spinning') || name.includes('elliptique')) {
      return 'bi-bicycle';
    }
    if (name.includes('rameur') || name.includes('rowing')) {
      return 'bi-arrow-left-right';
    }
    if (name.includes('stepper') || name.includes('escalier')) {
      return 'bi-arrow-up';
    }
    
    // Strength equipment
    if (name.includes('haltère') || name.includes('dumbbell') || name.includes('kettlebell')) {
      return 'bi-circle';
    }
    if (name.includes('presse') || name.includes('press') || name.includes('machine')) {
      return 'bi-gear';
    }
    if (name.includes('barre') || name.includes('bar')) {
      return 'bi-dash-lg';
    }
    if (name.includes('banc') || name.includes('bench')) {
      return 'bi-square';
    }
    
    // Accessories
    if (name.includes('tapis') && name.includes('yoga')) {
      return 'bi-circle-square';
    }
    if (name.includes('ballon') || name.includes('ball')) {
      return 'bi-circle-fill';
    }
    
    // Default based on type
    if (type.includes('cardio')) {
      return 'bi-heart-pulse';
    }
    if (type.includes('musculation') || type.includes('strength')) {
      return 'bi-lightning-charge';
    }
    if (type.includes('accessoire')) {
      return 'bi-box';
    }
    
    return 'bi-activity';
  }

  afficherDonnees(item: Equipment): void {
    Swal.fire({
      title: 'Afficher donner',
      html: `
        <div class="text-start">
          <p><strong>Nom:</strong> ${item.name}</p>
          <p><strong>Type:</strong> ${item.type}</p>
          <p><strong>Localisation:</strong> ${item.location}</p>
          <p><strong>Statut:</strong> ${this.getStatusLabel(item.status)}</p>
          <p><strong>Date d'achat:</strong> ${new Date(item.purchaseDate).toLocaleDateString('fr-FR')}</p>
          ${item.lastMaintenance ? `<p><strong>Dernière maintenance:</strong> ${new Date(item.lastMaintenance).toLocaleDateString('fr-FR')}</p>` : ''}
          ${item.nextMaintenance ? `<p><strong>Prochaine maintenance:</strong> ${new Date(item.nextMaintenance).toLocaleDateString('fr-FR')}</p>` : ''}
          ${item.notes ? `<p><strong>Notes:</strong> ${item.notes}</p>` : ''}
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Fermer',
      confirmButtonColor: '#0d6efd'
    });
  }

  modifierDonnees(item: Equipment): void {
    Swal.fire({
      title: 'Modifier donner',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Nom</label>
          <input id="swal-name" class="swal2-input" value="${item.name}" placeholder="Nom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Type</label>
          <input id="swal-type" class="swal2-input" value="${item.type}" placeholder="Type">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Localisation</label>
          <input id="swal-location" class="swal2-input" value="${item.location}" placeholder="Localisation">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Statut</label>
          <select id="swal-status" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="available" ${item.status === 'available' ? 'selected' : ''}>Disponible</option>
            <option value="maintenance" ${item.status === 'maintenance' ? 'selected' : ''}>En maintenance</option>
            <option value="out_of_order" ${item.status === 'out_of_order' ? 'selected' : ''}>Hors service</option>
          </select>
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Date d'achat</label>
          <input id="swal-purchaseDate" type="date" class="swal2-input" value="${new Date(item.purchaseDate).toISOString().split('T')[0]}">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Notes</label>
          <textarea id="swal-notes" class="swal2-textarea" placeholder="Notes">${item.notes || ''}</textarea>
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
          type: (document.getElementById('swal-type') as HTMLInputElement).value,
          location: (document.getElementById('swal-location') as HTMLInputElement).value,
          status: (document.getElementById('swal-status') as HTMLSelectElement).value,
          purchaseDate: (document.getElementById('swal-purchaseDate') as HTMLInputElement).value,
          notes: (document.getElementById('swal-notes') as HTMLTextAreaElement).value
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
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Nom</label>
          <input id="swal-name" class="swal2-input" placeholder="Nom">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Type</label>
          <input id="swal-type" class="swal2-input" placeholder="Type">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Localisation</label>
          <input id="swal-location" class="swal2-input" placeholder="Localisation">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Statut</label>
          <select id="swal-status" class="swal2-select" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
            <option value="available">Disponible</option>
            <option value="maintenance">En maintenance</option>
            <option value="out_of_order">Hors service</option>
          </select>
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Date d'achat</label>
          <input id="swal-purchaseDate" type="date" class="swal2-input">
          
          <label style="display: block; margin-top: 10px; margin-bottom: 5px; font-weight: bold;">Notes</label>
          <textarea id="swal-notes" class="swal2-textarea" placeholder="Notes"></textarea>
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
          name: (document.getElementById('swal-name') as HTMLInputElement).value,
          type: (document.getElementById('swal-type') as HTMLInputElement).value,
          location: (document.getElementById('swal-location') as HTMLInputElement).value,
          status: (document.getElementById('swal-status') as HTMLSelectElement).value,
          purchaseDate: (document.getElementById('swal-purchaseDate') as HTMLInputElement).value,
          notes: (document.getElementById('swal-notes') as HTMLTextAreaElement).value
        };
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        Swal.fire('Ajouté!', 'Les données ont été ajoutées avec succès.', 'success');
      }
    });
  }
}

