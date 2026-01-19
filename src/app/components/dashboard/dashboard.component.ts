import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PeopleService } from '../../services/people.service';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalEmployees = 0;
  activeEmployees = 0;
  inactiveEmployees = 0;
  recentEmployees: Person[] = [];

  constructor(
    private service: PeopleService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.service.getAll().subscribe({
      next: (data) => {
        console.log('Dashboard Data Fetched:', data);
        if (data && Array.isArray(data)) {
          this.totalEmployees = data.length;
          this.activeEmployees = data.filter(p => p.isPermittedToLogon).length;
          this.inactiveEmployees = data.filter(p => !p.isPermittedToLogon).length;

          // Sort by personID descending to show the actual newest employees
          this.recentEmployees = [...data]
            .sort((a, b) => b.personID - a.personID)
            .slice(0, 5);

          this.cdr.markForCheck();
        }
      },
      error: (err) => {
        console.error('Dashboard Data Error:', err);
      }
    });
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
