import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

export const authRoleGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const snack = inject(MatSnackBar);

  if (!auth.isLoggedIn()) {
    snack.open("Vous devez vous connecter", "Fermer", { duration: 3000 });
    router.navigate(['/auth/login']);
    return false;
  }

  const expectedRoles = route.data["roles"] as string[] | undefined;
  const userRole = auth.getUserRole()?.toLowerCase();

  console.log("🔍 ROLE UTILISATEUR =", userRole);
  console.log("🔍 ROLES AUTORISÉS =", expectedRoles);

  if (!userRole) {
    snack.open("Utilisateur non valide", "Fermer", { duration: 3000 });
    router.navigate(['/auth/login']);
    return false;
  }

  if (expectedRoles && !expectedRoles.map(r => r.toLowerCase()).includes(userRole)) {
    snack.open("Accès refusé : rôle non autorisé", "Fermer", { duration: 3000 });
    router.navigate(['/dashboard']);
    return false;
  }

  return true;
};
