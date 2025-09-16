import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { catchError, map, of } from 'rxjs';

export const roleGuard: CanActivateFn =
 (route:ActivatedRouteSnapshot,
   state:RouterStateSnapshot
  ) => {

    const authService = inject(AuthService);
    const router = inject(Router);

    const expectedRoles:string[] = route.data['roles'] ;
    return authService.getUser().pipe(
      map((user)=>{
        const userRole = user.role;
        if(expectedRoles.includes(userRole)){
          return true ;
        }else{
          router.navigate(['/login'])
          return false
        }
      }

      ),catchError(() =>{
        router.navigate(['/login']);
        return of(false)
      })
    )
  return true;
};
