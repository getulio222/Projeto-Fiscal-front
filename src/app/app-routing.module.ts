import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { AuthGuard } from "./security/auth.guard";

import { HomeComponent } from "./pages/home/home.component";
import { LoginComponent } from "./pages/login/login.component";
import { ClienteCadastroComponent } from "./pages/cliente-cadastro/cliente-cadastro.component";
import { ClienteAlteracaoComponent } from "./pages/cliente-alteracao/cliente-alteracao.component";
import { ClienteConsultaComponent } from "./pages/cliente-consulta/cliente-consulta.component";
import { ClienteExclusaoComponent } from "./pages/cliente-exclusao/cliente-exclusao.component";
import { ClienteListagemComponent } from "./pages/cliente-listagem/cliente-listagem.component";

const routes: Routes = [
  { path: "login", component: LoginComponent },
  {
    path: "",
    component: HomeComponent,
    canActivate: [AuthGuard],
  },

  {
    path: "cliente/cadastro",
    component: ClienteCadastroComponent,
    canActivate: [AuthGuard],
    data: { roles: ["ADMIN", "OPERADOR"] },
  },
  {
    path: "cliente/alteracao",
    component: ClienteAlteracaoComponent,
    canActivate: [AuthGuard],
    data: { roles: ["ADMIN", "OPERADOR"] },
  },
  {
    path: "cliente/consulta",
    component: ClienteConsultaComponent,
    canActivate: [AuthGuard],
    data: { roles: ["ADMIN", "OPERADOR", "CONSULTA"] },
  },
  {
    path: "cliente/exclusao",
    component: ClienteExclusaoComponent,
    canActivate: [AuthGuard],
    data: { roles: ["ADMIN"] },
  },
  {
    path: "cliente/listagem",
    component: ClienteListagemComponent,
    canActivate: [AuthGuard],
    data: { roles: ["ADMIN", "OPERADOR", "CONSULTA"] },
  },

  { path: "**", redirectTo: "" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
