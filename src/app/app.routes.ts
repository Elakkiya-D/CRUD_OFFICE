import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PeopleListComponent } from './components/people-list/people-list.component';
import { PeopleAddComponent } from './components/people-add/people-add.component';
import { PeopleEditComponent } from './components/people-edit/people-edit.component';

export const routes: Routes = [
  // Default redirect to Dashboard
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  // DASHBOARD
  { path: 'dashboard', component: DashboardComponent },

  // LIST
  { path: 'people', component: PeopleListComponent },

  // ADD
  { path: 'people/add', component: PeopleAddComponent },

  // EDIT
  { path: 'people/edit/:id', component: PeopleEditComponent },

  // Fallback
  { path: '**', redirectTo: 'dashboard' }
];
