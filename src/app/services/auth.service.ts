import { Injectable } from "@angular/core";
import Keycloak from "keycloak-js";
import { environment } from "../../environments/environment";

@Injectable({ providedIn: "root" })
export class AuthService {
  private readonly keycloak = new Keycloak(environment.keycloak);

  initialize(): Promise<void> {
    return this.keycloak.init({
      onLoad: "check-sso",
      pkceMethod: "S256",
      checkLoginIframe: false,
    }).then(() => undefined);
  }

  login(): Promise<void> {
    return this.keycloak.login({
      redirectUri: `${window.location.origin}/`,
    });
  }

  logout(): Promise<void> {
    return this.keycloak.logout({
      redirectUri: `${window.location.origin}/login`,
    });
  }

  isAuthenticated(): boolean {
    return Boolean(this.keycloak.authenticated);
  }

  async getToken(): Promise<string | undefined> {
    if (!this.keycloak.authenticated) {
      return undefined;
    }

    await this.keycloak.updateToken(30);
    return this.keycloak.token;
  }

  hasAnyRole(roles: string[]): boolean {
    return roles.some((role) => this.keycloak.hasRealmRole(role));
  }

  get username(): string {
    return this.keycloak.tokenParsed?.["preferred_username"] || "Usuário";
  }
}
