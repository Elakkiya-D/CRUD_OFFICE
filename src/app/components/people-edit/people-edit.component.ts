import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PeopleService } from '../../services/people.service';

@Component({
  selector: 'app-people-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './people-edit.component.html'
})
export class PeopleEditComponent {

  person: any = {};

  constructor(
    private router: Router,
    private peopleService: PeopleService
  ) {
    const nav = history.state;
    if (!nav || !nav.person) {
      this.router.navigate(['/people']);
      return;
    }
    this.person = { ...nav.person };
  }

  update() {
    this.peopleService.update(this.person.personID, this.person)
      .subscribe(() => {
        alert('Updated successfully');
        this.router.navigate(['/people']);
      });
  }

  cancel() {
    this.router.navigate(['/people']);
  }
}
