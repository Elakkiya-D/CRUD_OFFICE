import { Routes } from '@angular/router';
import { PeopleListComponent } from './components/people-list/people-list.component';
import { PeopleAddComponent } from './components/people-add/people-add.component';
import { PeopleEditComponent } from './components/people-edit/people-edit.component';

export const routes: Routes = [
  // Default redirect
  { path: '', redirectTo: 'people', pathMatch: 'full' },

  // LIST
  { path: 'people', component: PeopleListComponent },

  // ADD
  { path: 'people/add', component: PeopleAddComponent },

  // EDIT
  { path: 'people/edit/:id', component: PeopleEditComponent },

  // Fallback
  { path: '**', redirectTo: 'people' }
];
