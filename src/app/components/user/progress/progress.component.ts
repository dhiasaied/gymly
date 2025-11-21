import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { AuthService } from '../../../services/auth.service';
import { Progress } from '../../../models/session.model';

@Component({
  selector: 'app-user-progress',
  standalone: false,
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.scss'
})
export class UserProgressComponent implements OnInit {
  progress: Progress[] = [];

  constructor(
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.dataService.getProgress(user.id).subscribe(prog => this.progress = prog);
    }
  }
}

