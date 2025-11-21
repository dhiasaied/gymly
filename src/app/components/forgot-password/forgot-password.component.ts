import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent {
  cin: string = '';
  email: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  step: 'request' | 'reset' = 'request';
  error: string = '';
  success: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onRequestReset(): void {
    if (!this.cin || !this.email) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.forgotPassword(this.cin, this.email).subscribe({
      next: (found) => {
        if (found) {
          this.step = 'reset';
          this.success = 'Vérification réussie. Veuillez définir un nouveau mot de passe.';
        } else {
          this.error = 'CIN ou email incorrect';
        }
        this.loading = false;
      },
      error: () => {
        this.error = 'Une erreur est survenue';
        this.loading = false;
      }
    });
  }

  onResetPassword(): void {
    if (!this.newPassword || !this.confirmPassword) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.error = 'Les mots de passe ne correspondent pas';
      return;
    }

    if (this.newPassword.length < 6) {
      this.error = 'Le mot de passe doit contenir au moins 6 caractères';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.resetPassword(this.cin, this.newPassword).subscribe({
      next: (success) => {
        if (success) {
          this.success = 'Mot de passe réinitialisé avec succès ! Redirection...';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 1500);
        } else {
          this.error = 'Une erreur est survenue';
          this.loading = false;
        }
      },
      error: () => {
        this.error = 'Une erreur est survenue';
        this.loading = false;
      }
    });
  }
}

