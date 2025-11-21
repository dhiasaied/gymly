import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { AuthService } from '../../../services/auth.service';
import { Program } from '../../../models/session.model';

@Component({
  selector: 'app-user-programs',
  standalone: false,
  templateUrl: './programs.component.html',
  styleUrl: './programs.component.scss'
})
export class UserProgramsComponent implements OnInit {
  programs: Program[] = [];

  constructor(
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.dataService.getPrograms(user.id).subscribe(progs => this.programs = progs);
    }
  }
}

