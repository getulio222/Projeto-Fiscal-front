import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
    selector: "app-home",
    templateUrl: "./home.component.html",
    styleUrls: ["./home.component.scss"],
    imports: [RouterLink]
})
export class HomeComponent {
  constructor(public readonly auth: AuthService) {}

  sair(): Promise<void> {
    return this.auth.logout();
  }
}
