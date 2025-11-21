import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../models/user.model';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  cin: string = '';
  password: string = '';
  error: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.cin || !this.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.login(this.cin, this.password).subscribe({
      next: (user) => {
        if (user) {
          if (user.role === UserRole.DIRECTOR) {
            this.router.navigate(['/director/dashboard']);
          } else if (user.role === UserRole.COACH) {
            this.router.navigate(['/coach/dashboard']);
          } else {
            this.router.navigate(['/user/dashboard']);
          }
        } else {
          this.error = 'CIN ou mot de passe incorrect';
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

