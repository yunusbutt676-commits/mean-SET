import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');
  const userData = localStorage.getItem('user');

  // Not logged in
  if (!token || !userData) {
    router.navigate(['/login']);
    return false;
  }

  const user = JSON.parse(userData);
  const requiredRole = route.data?.['role'];

  // Role check
  if (requiredRole && user.role !== requiredRole) {
    // If wrong role, send them where they belong
    if (user.role === 'admin') {
      router.navigate(['/dashboard']);
    } else {
      router.navigate(['/expenses']);
    }
    return false;
  }

  return true;
};
