import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PeopleService } from '../../services/people.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './people-add.component.html'
})
export class PeopleAddComponent {

  name = '';
  phone = '';
  working = true;

  constructor(
    private service: PeopleService,
    private router: Router
  ) { }

  save() {
    this.service.add({
      fullName: this.name,
      preferredName: this.name,
      logonName: 'NO',
      phoneNumber: this.phone
    }).subscribe(() => {
      alert('Employee added');
      this.router.navigate(['/people']);
    });
  }
}
