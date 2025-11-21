import { Component } from '@angular/core';
import Swal from 'sweetalert2';

interface Program {
  id: number;
  name: string;
  description: string;
  duration: number;
  discipline: string;
  clients: number;
  status: string;
}

@Component({
  selector: 'app-coach-programs',
  templateUrl: './programs.component.html',
  styleUrls: ['./programs.component.scss']
})
export class CoachProgramsComponent {
  programs: Program[] = [
    { id: 1, name: 'Programme 1', description: 'Description 1', duration: 12, discipline: 'Musculation', clients: 5, status: 'Actif' },
    { id: 2, name: 'Programme 2', description: 'Description 2', duration: 8, discipline: 'Cardio', clients: 3, status: 'Actif' }
  ];

  afficherDonnees(programId: number): void {
    const program = this.programs.find(p => p.id === programId);
    if (!program) return;

    Swal.fire({
      title: 'Afficher données',
      html: `
        <div class="text-start">
          <p><strong>ID Programme:</strong> ${program.id}</p>
          <p><strong>Nom:</strong> ${program.name}</p>
          <p><strong>Description:</strong> ${program.description}</p>
          <p><strong>Durée:</strong> ${program.duration} semaines</p>
          <p><strong>Clients:</strong> ${program.clients}</p>
          <p><strong>Discipline:</strong> ${program.discipline}</p>
          <p><strong>Statut:</strong> <span class="badge bg-success">${program.status}</span></p>
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Fermer',
      confirmButtonColor: '#0d6efd'
    });
  }

  modifierDonnees(programId: number): void {
    const program = this.programs.find(p => p.id === programId);
    if (!program) return;

    Swal.fire({
      title: 'Modifier données',
      html: `
        <label>Nom du programme</label>
        <input id="swal-name" class="swal2-input" value="${program.name}">
        <label>Description</label>
        <textarea id="swal-description" class="swal2-textarea">${program.description}</textarea>
        <label>Durée (semaines)</label>
        <input id="swal-duration" type="number" class="swal2-input" value="${program.duration}">
        <label>Discipline</label>
        <select id="swal-discipline" class="swal2-select">
          <option value="Musculation" ${program.discipline==='Musculation'?'selected':''}>Musculation</option>
          <option value="Cardio" ${program.discipline==='Cardio'?'selected':''}>Cardio</option>
          <option value="Yoga" ${program.discipline==='Yoga'?'selected':''}>Yoga</option>
          <option value="Pilates" ${program.discipline==='Pilates'?'selected':''}>Pilates</option>
          <option value="Autre" ${program.discipline==='Autre'?'selected':''}>Autre</option>
        </select>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Enregistrer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#0d6efd',
      cancelButtonColor: '#6c757d',
      preConfirm: () => {
        return {
          name: (document.getElementById('swal-name') as HTMLInputElement).value,
          description: (document.getElementById('swal-description') as HTMLTextAreaElement).value,
          duration: +(document.getElementById('swal-duration') as HTMLInputElement).value,
          discipline: (document.getElementById('swal-discipline') as HTMLSelectElement).value
        };
      }
    }).then(result => {
      if (result.isConfirmed && result.value) {
        Object.assign(program, result.value);
        Swal.fire('Modifié!', 'Les données ont été modifiées avec succès.', 'success');
      }
    });
  }

  ajouterDonnees(): void {
    Swal.fire({
      title: 'Ajouter données',
      html: `
        <label>Nom du programme</label>
        <input id="swal-name" class="swal2-input" placeholder="Nom">
        <label>Description</label>
        <textarea id="swal-description" class="swal2-textarea" placeholder="Description"></textarea>
        <label>Durée (semaines)</label>
        <input id="swal-duration" type="number" class="swal2-input" placeholder="Durée">
        <label>Discipline</label>
        <select id="swal-discipline" class="swal2-select">
          <option value="Musculation">Musculation</option>
          <option value="Cardio">Cardio</option>
          <option value="Yoga">Yoga</option>
          <option value="Pilates">Pilates</option>
          <option value="Autre">Autre</option>
        </select>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Ajouter',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#0d6efd',
      cancelButtonColor: '#6c757d',
      preConfirm: () => {
        return {
          name: (document.getElementById('swal-name') as HTMLInputElement).value,
          description: (document.getElementById('swal-description') as HTMLTextAreaElement).value,
          duration: +(document.getElementById('swal-duration') as HTMLInputElement).value,
          discipline: (document.getElementById('swal-discipline') as HTMLSelectElement).value,
        };
      }
    }).then(result => {
      if (result.isConfirmed && result.value) {
        const newProgram: Program = {
          id: this.programs.length + 1,
          name: result.value.name,
          description: result.value.description,
          duration: result.value.duration,
          discipline: result.value.discipline,
          clients: 0,
          status: 'Actif'
        };
        this.programs.push(newProgram);
        Swal.fire('Ajouté!', 'Les données ont été ajoutées avec succès.', 'success');
      }
    });
  }

  deleteProgram(programId: number): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cette action est irréversible !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then(result => {
      if (result.isConfirmed) {
        this.programs = this.programs.filter(p => p.id !== programId);
        Swal.fire('Supprimé!', 'Le programme a été supprimé.', 'success');
      }
    });
  }
}
