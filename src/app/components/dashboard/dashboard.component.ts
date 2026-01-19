import { Component, OnInit } from '@angular/core';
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
  
  totalEmployees = 25;
  activeEmployees = 24;
  inactiveEmployees = 1;
  recentEmployees: Person[] = [];

  constructor(
    private service: PeopleService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.service.getAll().subscribe({
      next: (data) => {
        this.totalEmployees = data.length;
      
        this.recentEmployees = data.slice(-5).reverse();
      },
      error: (err) => console.error(err)
    });
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
