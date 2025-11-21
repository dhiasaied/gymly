import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { DataService } from '../../../services/data.service';
import { Subscription } from '../../../models/subscription.model';

@Component({
  selector: 'app-user-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class UserDashboardComponent implements OnInit {
  subscription: Subscription | null = null;
  user: any = null;

  constructor(
    private authService: AuthService,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    if (this.user?.subscriptionId) {
      this.dataService.getSubscriptions().subscribe(subs => {
        this.subscription = subs.find(s => s.id === this.user?.subscriptionId) || null;
      });
    }
  }
}

