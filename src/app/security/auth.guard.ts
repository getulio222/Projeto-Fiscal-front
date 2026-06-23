import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(private auth: AuthService, private router: Router) {}

  async canActivate(route: ActivatedRouteSnapshot): Promise<boolean | UrlTree> {
    if (!this.auth.isAuthenticated()) {
      await this.auth.login();
      return false;
    }

    const roles = route.data['roles'] as string[] | undefined;
    if (roles?.length && !this.auth.hasAnyRole(roles)) {
      return this.router.createUrlTree(['/']);
    }

    return true;
  }
}
