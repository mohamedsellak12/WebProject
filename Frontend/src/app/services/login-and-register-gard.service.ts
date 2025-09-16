import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class LoginAndRegisterGardService implements CanActivate {

 constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | Observable<boolean> | Promise<boolean> {
    if (this.authService.isLoggedIn()) {
      // Rediriger vers une autre page (par exemple dashboard) si déjà connecté
      this.router.navigate(['/']);
      return false;
    }
    // Laisser accéder à login/register/reset-password si non connecté
    return true;
  }
}
