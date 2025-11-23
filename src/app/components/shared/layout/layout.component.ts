import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { User, UserRole } from '../../../models/user.model';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  currentUser: User | null = null;
  isMenuOpen: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getDashboardRoute(): string {
    if (!this.currentUser) return '/login';
    
    switch (this.currentUser.role) {
      case UserRole.DIRECTOR:
        return '/director/dashboard';
      case UserRole.COACH:
        return '/coach/dashboard';
      default:
        return '/user/dashboard';
    }
  }

  getRoleLabel(): string {
    if (!this.currentUser) return '';
    
    switch (this.currentUser.role) {
      case UserRole.DIRECTOR:
        return 'Directeur';
      case UserRole.COACH:
        return 'Coach';
      default:
        return 'Membre';
    }
  }

  getProfileRoute(): string {
    if (!this.currentUser) return '/login';
    
    switch (this.currentUser.role) {
      case UserRole.DIRECTOR:
        return '/director/profile';
      case UserRole.COACH:
        return '/coach/profile';
      default:
        return '/user/profile';
    }
  }
}

