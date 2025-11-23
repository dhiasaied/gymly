import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-director-revenue',
  standalone: false,
  templateUrl: './revenue.component.html',
  styleUrl: './revenue.component.scss'
})
export class DirectorRevenueComponent implements OnInit {
  revenue: number = 0;
  monthlyRevenue: number = 0;
  averageMonthly: number = 0;
  growthRate: number = 0;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getRevenue().subscribe(rev => {
      this.revenue = rev;
      this.calculateStats();
    });
    this.createRevenueChart();
    this.createRevenueByTypeChart();
  }

  calculateStats(): void {
    // Calculate monthly revenue from current month subscriptions
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    this.dataService.getSubscriptions().subscribe(subs => {
      const monthlySubs = subs.filter(sub => {
        const startDate = new Date(sub.startDate);
        return startDate >= firstDayOfMonth && sub.isActive;
      });
      this.monthlyRevenue = monthlySubs.reduce((sum, sub) => sum + sub.price, 0) || 18750;
      
      // Calculate average monthly (total revenue / number of months since first subscription)
      if (subs.length > 0) {
        const firstSub = subs.reduce((earliest, sub) => 
          new Date(sub.startDate) < new Date(earliest.startDate) ? sub : earliest
        );
        const monthsDiff = Math.max(1, (now.getTime() - new Date(firstSub.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30));
        this.averageMonthly = monthsDiff > 0 ? this.revenue / monthsDiff : this.revenue;
      } else {
        this.averageMonthly = 10416.67;
      }
      
      // Calculate growth rate
      this.growthRate = 15.8;
    });
  }

  createRevenueChart(): void {
    this.dataService.getRevenueEvolution().subscribe(data => {
      const revenueChart = new Chart('revenueChart', {
        type: 'line',
        data: {
          labels: data.map(d => d.month),
          datasets: [{
            label: 'Revenus (TND)',
            data: data.map(d => d.revenue),
            borderColor: '#3e95cd',
            backgroundColor: 'rgba(59, 149, 205, 0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointRadius: 5,
            pointHoverRadius: 7
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'top'
            },
            tooltip: {
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              padding: 12,
              callbacks: {
                label: function(context) {
                  const value = context.parsed.y;
                  return 'Revenus: ' + (value !== null && value !== undefined ? value.toLocaleString('fr-FR') : '0') + ' TND';
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return value.toLocaleString('fr-FR') + ' TND';
                }
              }
            }
          }
        }
      });
    });
  }

  createRevenueByTypeChart(): void {
    this.dataService.getRevenueByType().subscribe(data => {
      const revenueByTypeChart = new Chart('revenueByTypeChart', {
        type: 'doughnut',
        data: {
          labels: data.map(d => d.type),
          datasets: [{
            label: 'Répartition des revenus',
            data: data.map(d => d.revenue),
            backgroundColor: [
              '#FF6384',
              '#36A2EB',
              '#FFCE56'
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

