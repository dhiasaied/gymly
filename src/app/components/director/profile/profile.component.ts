import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-director-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class DirectorProfileComponent implements OnInit {
  user: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
  }

  changePhoto(): void {
    // Create a file input element
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        // In a real app, you would upload the file to a server
        alert('Fonctionnalité de changement de photo à venir. Le fichier sélectionné: ' + file.name);
      }
    };
    input.click();
  }

  editProfile(): void {
    if (this.user) {
      // In a real app, you would open a modal or navigate to an edit page
      alert('Fonctionnalité de modification de profil à venir.');
    }
  }

  changePassword(): void {
    // In a real app, you would open a modal or navigate to a change password page
    alert('Fonctionnalité de changement de mot de passe à venir.');
  }
}

