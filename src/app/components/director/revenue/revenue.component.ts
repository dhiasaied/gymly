import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';

@Component({
  selector: 'app-director-revenue',
  standalone: false,
  templateUrl: './revenue.component.html',
  styleUrl: './revenue.component.scss'
})
export class DirectorRevenueComponent implements OnInit {
  revenue: number = 0;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getRevenue().subscribe(rev => this.revenue = rev);
  }
}

