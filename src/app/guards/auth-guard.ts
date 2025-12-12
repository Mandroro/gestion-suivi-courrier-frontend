import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'  // Angular va l'injecter automatiquement
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    // Vérifier si l'utilisateur est connecté
    const userId = localStorage.getItem('user_id');

    if (userId) {
      return true; // accès autorisé
    } else {
      // Rediriger vers la page login
      this.router.navigate(['/login']);
      return false;
    }
  }
}
