import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { DataService } from '../../../services/data.service';
import { Session } from '../../../models/session.model';

@Component({
  selector: 'app-coach-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class CoachDashboardComponent implements OnInit {
  sessions: Session[] = [];
  coach: any = null;

  constructor(
    private authService: AuthService,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.coach = this.authService.getCurrentUser();
    if (this.coach) {
      this.dataService.getSessionsByCoach(this.coach.id).subscribe(sess => {
        this.sessions = sess;
      });
    }
  }
}

