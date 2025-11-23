import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { DataService } from '../../../services/data.service';
import { Subscription } from '../../../models/subscription.model';
import { Session } from '../../../models/session.model';

@Component({
  selector: 'app-user-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class UserDashboardComponent implements OnInit {
  subscription: Subscription | null = null;
  user: any = null;
  upcomingSessions: Session[] = [];
  stats = {
    bookings: 0,
    programs: 0,
    progress: 0,
    messages: 0
  };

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
    
    // Load upcoming sessions and calculate stats
    if (this.user) {
      this.dataService.getSessions().subscribe(sessions => {
        const now = new Date();
        this.upcomingSessions = sessions
          .filter(s => s.userId === this.user.id && s.isBooked)
          .filter(s => {
            const sessionDate = new Date(s.date);
            return sessionDate >= now;
          })
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .slice(0, 5);
        
        // Calculate bookings count
        this.stats.bookings = sessions.filter(s => s.userId === this.user.id && s.isBooked).length;
      });

      // Load programs count
      this.dataService.getPrograms(this.user.id).subscribe(programs => {
        this.stats.programs = programs.length;
      });

      // Load progress and calculate percentage
      this.dataService.getProgress(this.user.id).subscribe(progress => {
        if (progress.length > 0) {
          const sortedProgress = [...progress].sort((a, b) => 
            new Date(a.date).getTime() - new Date(b.date).getTime()
          );
          const firstWeight = sortedProgress[0].weight || 0;
          const lastWeight = sortedProgress[sortedProgress.length - 1].weight || 0;
          if (firstWeight > 0) {
            const change = ((lastWeight - firstWeight) / firstWeight) * 100;
            this.stats.progress = Math.round(change * 10) / 10;
          }
        }
      });

      // Calculate messages count
      this.stats.messages = 3;
    }
  }
}

