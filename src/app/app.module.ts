import { inject, NgModule, provideAppInitializer } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";

import { AppComponent } from "./app.component";
import { AppRoutingModule } from "./app-routing.module";

import { LoginComponent } from "./pages/login/login.component";
import { HomeComponent } from "./pages/home/home.component";

import { ClienteCadastroComponent } from "./pages/cliente-cadastro/cliente-cadastro.component";
import { ClienteAlteracaoComponent } from "./pages/cliente-alteracao/cliente-alteracao.component";
import { ClienteConsultaComponent } from "./pages/cliente-consulta/cliente-consulta.component";
import { ClienteExclusaoComponent } from "./pages/cliente-exclusao/cliente-exclusao.component";

import { AuthInterceptor } from "./security/auth.interceptor";
import { ClienteListagemComponent } from "./pages/cliente-listagem/cliente-listagem.component";
import { AuthService } from "./services/auth.service";

@NgModule({ declarations: [AppComponent],
    bootstrap: [AppComponent], imports: [BrowserModule,
        ReactiveFormsModule,
        FormsModule,
        AppRoutingModule, LoginComponent,
        HomeComponent,
        ClienteCadastroComponent,
        ClienteAlteracaoComponent,
        ClienteConsultaComponent,
        ClienteExclusaoComponent,
        ClienteListagemComponent], providers: [
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
        provideHttpClient(withInterceptorsFromDi()),
        provideAppInitializer(() => inject(AuthService).initialize()),
    ] })
export class AppModule {}
