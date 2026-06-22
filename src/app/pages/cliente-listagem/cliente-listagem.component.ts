import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { ClienteResponse } from "../../models/cliente.model";
import { ClienteService } from "../../services/cliente.service";

@Component({
    selector: "app-cliente-listagem",
    templateUrl: "./cliente-listagem.component.html",
    styleUrls: ["./cliente-listagem.component.scss"],
    imports: [FormsModule]
})
export class ClienteListagemComponent {
  nomeRazaoSocial = "";
  cpfCnpj = "";
  msg = "";

  qtd = 0;
  resultados: ClienteResponse[] = [];

  constructor(private clienteService: ClienteService, private router: Router) {}

  buscar(): void {
    this.msg = "";
    this.resultados = [];
    this.qtd = 0;

    const nomeRazaoSocial = this.nomeRazaoSocial.trim();
    const cpfCnpj = this.cpfCnpj.replace(/\D/g, "");

    if (!nomeRazaoSocial && !cpfCnpj) {
      this.msg = "Informe o nome/razão social ou CPF/CNPJ.";
      return;
    }

    if (cpfCnpj) {
      this.clienteService.buscarPorCpfCnpj(cpfCnpj).subscribe({
        next: (cliente) => {
          this.resultados = [cliente];
          this.qtd = this.resultados.length;
        },
        error: () => {
          this.msg = "Cliente não localizado.";
        },
      });
      return;
    }

    this.clienteService.buscarPorNome(nomeRazaoSocial).subscribe({
      next: (clientes) => {
        if (!clientes.length) {
          this.msg = "Cliente não localizado.";
          return;
        }

        this.resultados = clientes;
        this.qtd = this.resultados.length;
      },
      error: () => {
        this.msg = "Cliente não localizado.";
      },
    });
  }

  limpar(): void {
    this.nomeRazaoSocial = "";
    this.cpfCnpj = "";
    this.msg = "";
    this.qtd = 0;
    this.resultados = [];
  }

  voltar(): void {
    this.router.navigate(["/"]);
  }
}
