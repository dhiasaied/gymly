import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { Chart, registerables } from 'chart.js';
import { forkJoin } from 'rxjs';
Chart.register(...registerables);

@Component({
  selector: 'app-director-statistics',
  standalone: false,
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss'
})
export class DirectorStatisticsComponent implements OnInit {
  activeMembers: number = 45;
  sessionsThisMonth: number = 128;
  trainingHours: number = 342;
  attendanceRate: number = 78;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadStatistics();
    this.createDailyActivityChart();
    this.createActivityByDisciplineChart();
  }

  loadStatistics(): void {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    forkJoin({
      activeMembers: this.dataService.getActiveSubscriptions(),
      sessions: this.dataService.getSessions(),
      todayEntries: this.dataService.getTodayEntries()
    }).subscribe(({ activeMembers, sessions, todayEntries }) => {
      // Membres actifs
      if (activeMembers && activeMembers > 0) {
        this.activeMembers = activeMembers;
      }

      // Séances ce mois
      if (sessions && sessions.length > 0) {
        const thisMonthSessions = sessions.filter(s => {
          const sessionDate = new Date(s.date);
          return sessionDate >= firstDayOfMonth && sessionDate <= today;
        });
        if (thisMonthSessions.length > 0) {
          this.sessionsThisMonth = thisMonthSessions.length;
        }
      }

      // Heures d'entraînement
      if (sessions && sessions.length > 0) {
        const totalHours = sessions.reduce((total, session) => {
          const start = new Date(`1970-01-01T${session.startTime}`);
          const end = new Date(`1970-01-01T${session.endTime}`);
          const duration = (end.getTime() - start.getTime()) / (1000 * 60 * 60); // in hours
          return total + duration;
        }, 0);
        if (totalHours > 0) {
          this.trainingHours = Math.round(totalHours);
        }
      }

      // Taux de fréquentation
      if (activeMembers && activeMembers > 0 && todayEntries !== undefined) {
        const rate = Math.round((todayEntries / activeMembers) * 100);
        if (rate > 0) {
          this.attendanceRate = rate;
        }
      }
    });
  }

  createDailyActivityChart(): void {
    this.dataService.getDailyActivity().subscribe(data => {
      const dailyActivityChart = new Chart('dailyActivityChart', {
        type: 'bar',
        data: {
          labels: data.map(d => d.day),
          datasets: [{
            label: 'Entrées',
            data: data.map(d => d.entries),
            backgroundColor: '#3e95cd'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      });
    });
  }

  createActivityByDisciplineChart(): void {
    this.dataService.getActivityByDiscipline().subscribe(data => {
      const activityByDisciplineChart = new Chart('activityByDisciplineChart', {
        type: 'pie',
        data: {
          labels: data.map(d => d.discipline),
          datasets: [{
            label: 'Heures d\'entraînement',
            data: data.map(d => d.hours),
            backgroundColor: [
              '#FF6384',
              '#36A2EB',
              '#FFCE56',
              '#4BC0C0',
              '#9966FF'
            ]
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    });
  }
}

