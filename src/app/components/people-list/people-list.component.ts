import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PeopleService } from '../../services/people.service';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-people-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './people-list.component.html',
  styleUrls: ['./people-list.component.css']
})
export class PeopleListComponent implements OnInit {

  people: Person[] = [];
  loading = true;
  successMsg = '';

  constructor(
    private service: PeopleService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadPeople();
  }

  loadPeople(): void {
    console.log('LOAD PEOPLE CALLED');

    this.service.getAll().subscribe({
      next: data => {
        console.log('API DATA:', data);

        this.people = data;
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: err => {
        console.error(err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goToAdd(): void {
    this.router.navigate(['/people/add']);
  }
  edit(person: any) {
    this.router.navigate(['/people/edit', person.personID], {
      state: { person }
    });
  }




  delete(id: number): void {
    this.service.delete(id).subscribe(() => {
      this.successMsg = 'Deleted Successfully!';
      this.cdr.detectChanges();
      this.loadPeople();
      setTimeout(() => {
        this.successMsg = '';
        this.cdr.detectChanges();
      }, 3000);
    });
  }
}
