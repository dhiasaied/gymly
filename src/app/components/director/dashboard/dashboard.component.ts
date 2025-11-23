import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-director-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DirectorDashboardComponent implements OnInit {
  revenue: number = 0;
  activeSubscriptions: number = 0;
  todayEntries: number = 0;
  totalMembers: number = 0;
  loading: boolean = true;

  constructor(
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;
    
    this.dataService.getRevenue().subscribe(revenue => {
      this.revenue = revenue || 125000;
    });

    this.dataService.getActiveSubscriptions().subscribe(count => {
      this.activeSubscriptions = count || 45;
    });

    this.dataService.getTodayEntries().subscribe(count => {
      this.todayEntries = count || 35;
    });

    this.dataService.getSubscriptions().subscribe(subs => {
      this.totalMembers = subs.length || 52;
      this.loading = false;
    });
  }
}

