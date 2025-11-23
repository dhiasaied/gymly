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
    { 
      id: 1, 
      name: 'Transformation Complète 12 Semaines', 
      description: 'Programme intensif de 12 semaines combinant musculation et cardio pour une transformation complète du corps. Idéal pour perdre du poids et gagner en masse musculaire.', 
      duration: 12, 
      discipline: 'Musculation', 
      clients: 8, 
      status: 'Actif' 
    },
    { 
      id: 2, 
      name: 'Cardio Intensif - Perte de Poids', 
      description: 'Programme cardio de 8 semaines axé sur la perte de poids et l\'amélioration de l\'endurance cardiovasculaire. Sessions d\'entraînement HIIT et cardio modéré.', 
      duration: 8, 
      discipline: 'Cardio', 
      clients: 12, 
      status: 'Actif' 
    },
    { 
      id: 3, 
      name: 'Force et Puissance - Niveau Avancé', 
      description: 'Programme avancé de 16 semaines pour développer la force maximale et la puissance explosive. Focus sur les mouvements composés et la progression linéaire.', 
      duration: 16, 
      discipline: 'Musculation', 
      clients: 5, 
      status: 'Actif' 
    },
    { 
      id: 4, 
      name: 'Yoga Flow et Flexibilité', 
      description: 'Programme de 10 semaines pour améliorer la flexibilité, la mobilité et la relaxation. Combinaison de Vinyasa Flow, Yin Yoga et étirements profonds.', 
      duration: 10, 
      discipline: 'Yoga', 
      clients: 15, 
      status: 'Actif' 
    },
    { 
      id: 5, 
      name: 'Prise de Masse Musculaire', 
      description: 'Programme de 14 semaines spécialement conçu pour la prise de masse musculaire. Entraînement en hypertrophie avec nutrition optimisée.', 
      duration: 14, 
      discipline: 'Musculation', 
      clients: 7, 
      status: 'Actif' 
    },
    { 
      id: 6, 
      name: 'Pilates Core Strength', 
      description: 'Programme de 8 semaines axé sur le renforcement du core et l\'amélioration de la posture. Exercices de Pilates classiques et modernes.', 
      duration: 8, 
      discipline: 'Pilates', 
      clients: 10, 
      status: 'Actif' 
    },
    { 
      id: 7, 
      name: 'HIIT Fat Burner', 
      description: 'Programme intensif de 6 semaines utilisant l\'entraînement par intervalles à haute intensité (HIIT) pour brûler les graisses rapidement et efficacement.', 
      duration: 6, 
      discipline: 'Cardio', 
      clients: 18, 
      status: 'Actif' 
    },
    { 
      id: 8, 
      name: 'Débutant - Premiers Pas en Musculation', 
      description: 'Programme d\'initiation de 10 semaines pour les débutants. Apprentissage des mouvements de base, technique correcte et progression graduelle.', 
      duration: 10, 
      discipline: 'Musculation', 
      clients: 20, 
      status: 'Actif' 
    },
    { 
      id: 9, 
      name: 'Zumba Fitness Fun', 
      description: 'Programme de 12 semaines combinant danse latine et fitness. Cours dynamiques et énergiques pour s\'amuser tout en brûlant des calories.', 
      duration: 12, 
      discipline: 'Autre', 
      clients: 25, 
      status: 'Actif' 
    },
    { 
      id: 10, 
      name: 'Récupération Active et Mobilité', 
      description: 'Programme de 6 semaines axé sur la récupération, la mobilité articulaire et la prévention des blessures. Idéal pour compléter d\'autres entraînements.', 
      duration: 6, 
      discipline: 'Autre', 
      clients: 6, 
      status: 'Actif' 
    },
    { 
      id: 11, 
      name: 'CrossFit Functional Training', 
      description: 'Programme de 12 semaines inspiré du CrossFit. Entraînement fonctionnel varié combinant force, cardio et agilité pour une condition physique complète.', 
      duration: 12, 
      discipline: 'Autre', 
      clients: 9, 
      status: 'Actif' 
    },
    { 
      id: 12, 
      name: 'Préparation Marathon', 
      description: 'Programme de 20 semaines pour préparer un marathon. Plan d\'entraînement progressif incluant courses longues, fractionné et renforcement musculaire.', 
      duration: 20, 
      discipline: 'Cardio', 
      clients: 4, 
      status: 'Actif' 
    }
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
