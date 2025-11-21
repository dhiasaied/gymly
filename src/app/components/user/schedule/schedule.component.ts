import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { AuthService } from '../../../services/auth.service';
import { Session } from '../../../models/session.model';

@Component({
  selector: 'app-user-schedule',
  standalone: false,
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.scss'
})
export class UserScheduleComponent implements OnInit {
  sessions: Session[] = [];

  constructor(
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.dataService.getSessions().subscribe(sess => this.sessions = sess);
  }

  bookSession(sessionId: string): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.dataService.bookSession(sessionId, user.id, `${user.firstName} ${user.lastName}`).subscribe(() => {
        this.ngOnInit(); // Reload sessions
      });
    }
  }
}

