import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PeopleService } from '../../services/people.service';

@Component({
  selector: 'app-people-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './people-edit.component.html',
  styleUrls: ['./people-edit.component.css']
})
export class PeopleEditComponent {

  person: any = {};
  successMsg = '';

  constructor(
    private router: Router,
    private peopleService: PeopleService,
    private cdr: ChangeDetectorRef
  ) {
    const nav = history.state;
    if (!nav || !nav.person) {
      this.router.navigate(['/people']);
      return;
    }
    this.person = { ...nav.person };
  }

  update() {
    // Sync names like Add component does
    this.person.preferredName = this.person.fullName;
    this.peopleService.update(this.person.personID, this.person)
      .subscribe({
        next: () => {
          this.successMsg = 'Updated Successfully!';
          this.cdr.detectChanges();
          setTimeout(() => {
            this.router.navigate(['/people']);
          }, 1500);
        },
        error: (err) => {
          console.error('Update Error:', err);
          alert('Failed to update employee.');
        }
      });
  }

  cancel() {
    this.router.navigate(['/people']);
  }
}
