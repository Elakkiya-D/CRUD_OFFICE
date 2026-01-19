import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PeopleService } from '../../services/people.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './people-add.component.html',
  styleUrls: ['./people-add.component.css']
})
export class PeopleAddComponent {

  name = '';
  phone = '';
  working = true;
  successMsg = '';

  constructor(
    private service: PeopleService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  save() {
    this.service.add({
      fullName: this.name,
      preferredName: this.name,
      logonName: 'NO',
      phoneNumber: this.phone
    }).subscribe(() => {
      this.successMsg = 'Employee Added Successfully!';
      this.cdr.detectChanges();
      setTimeout(() => {
        this.router.navigate(['/people']);
      }, 1500);
    });
  }
}
