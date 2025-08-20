import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

import { LoginComponent } from '../pages/login/login.component';
import { RegisterComponent } from '../pages/register/register.component';
import { DashboardComponent } from '../pages/dashboard/dashboard.component';
import { ExpensesComponent } from '../pages/expenses/expenses.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Admin only
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard], data: { role: 'admin' } },

  // User only
  { path: 'expenses', component: ExpensesComponent, canActivate: [authGuard], data: { role: 'user' } },

  // Catch-all
  { path: '**', redirectTo: 'login' }
];
