import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { AuthService } from '../../../services/auth.service';
import { Progress } from '../../../models/session.model';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-user-progress',
  standalone: false,
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.scss'
})
export class UserProgressComponent implements OnInit, AfterViewInit {
  progress: Progress[] = [];
  @ViewChild('progressChart', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;
  chart: Chart | null = null;
  currentWeight: number = 0;
  progressPercentage: number = 0;
  completedSessions: number = 0;

  get sortedProgress(): Progress[] {
    return [...this.progress].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  constructor(
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.dataService.getProgress(user.id).subscribe(prog => {
        this.progress = prog;
        this.calculateStats();
        if (this.chartCanvas) {
          this.createChart();
        }
      });
    }
  }

  ngAfterViewInit(): void {
    if (this.progress.length > 0) {
      this.createChart();
    }
  }

  createChart(): void {
    if (!this.chartCanvas || this.progress.length === 0) return;

    // Destroy existing chart if any
    if (this.chart) {
      this.chart.destroy();
    }

    const sortedProgress = [...this.progress].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const labels = sortedProgress.map(p => new Date(p.date).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }));
    const weights = sortedProgress.map(p => p.weight || 0);

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Poids (kg)',
          data: weights,
          borderColor: '#0d6efd',
          backgroundColor: 'rgba(13, 110, 253, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: '#0d6efd',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              font: {
                size: 14,
                weight: 'bold'
              },
              padding: 20
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleFont: {
              size: 14,
              weight: 'bold'
            },
            bodyFont: {
              size: 13
            },
            cornerRadius: 8
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              font: {
                size: 12
              }
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              font: {
                size: 12
              }
            }
          }
        }
      }
    });
  }

  calculateStats(): void {
    if (this.progress.length > 0) {
      const sortedProgress = [...this.progress].sort((a, b) => 
        new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      const latest = sortedProgress[sortedProgress.length - 1];
      this.currentWeight = latest.weight || 0;
      
      // Calculate progress percentage based on first and last measurement
      if (sortedProgress.length > 1) {
        const firstWeight = sortedProgress[0].weight || 0;
        const lastWeight = latest.weight || 0;
        if (firstWeight > 0 && lastWeight > 0) {
          const change = ((lastWeight - firstWeight) / firstWeight) * 100;
          this.progressPercentage = Math.round(change * 10) / 10;
        } else {
          this.progressPercentage = 0;
        }
      } else {
        this.progressPercentage = 0;
      }
      
      // Calculate completed sessions from data service
      const user = this.authService.getCurrentUser();
      if (user) {
        this.dataService.getSessions().subscribe(sessions => {
          const completed = sessions.filter(s => 
            s.userId === user.id && s.isBooked && new Date(s.date) <= new Date()
          ).length;
          this.completedSessions = completed;
        });
      } else {
        this.completedSessions = 0;
      }
    } else {
      // Default values when no progress data
      this.currentWeight = 0;
      this.progressPercentage = 0;
      this.completedSessions = 0;
    }
  }

  addMeasurement(): void {
    // This would open a modal or form to add a new measurement
    console.log('Add measurement clicked');
  }

  getInitialWeight(): number {
    if (this.progress.length > 0) {
      const sortedProgress = [...this.progress].sort((a, b) => 
        new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      return sortedProgress[0].weight || 0;
    }
    return 0;
  }
}

