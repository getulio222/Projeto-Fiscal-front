import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { ClienteResponse } from "../../models/cliente.model";
import { ClienteService } from "../../services/cliente.service";

@Component({
    selector: "app-cliente-exclusao",
    templateUrl: "./cliente-exclusao.component.html",
    styleUrls: ["./cliente-exclusao.component.scss"],
    imports: [FormsModule]
})
export class ClienteExclusaoComponent {
  cpfCnpj = "";
  msg = "";
  cliente: ClienteResponse | null = null;
  clienteId: number | null = null;

  constructor(private clienteService: ClienteService, private router: Router) {}

  buscar(): void {
    this.msg = "";
    this.cliente = null;
    this.clienteId = null;

    const cpfCnpj = this.cpfCnpj.replace(/\D/g, "");
    if (!cpfCnpj) {
      this.msg = "Informe o CPF/CNPJ para realizar a busca.";
      return;
    }

    this.clienteService.buscarPorCpfCnpj(cpfCnpj).subscribe({
      next: (cliente) => {
        this.cliente = cliente;
        this.clienteId = cliente.id;
      },
      error: () => {
        this.msg = "Cliente não localizado.";
        this.cliente = null;
        this.clienteId = null;
      },
    });
  }

  excluir(): void {
    this.msg = "";

    if (!this.clienteId) {
      this.msg = "Busque um cliente antes de excluir.";
      return;
    }

    const confirmar = confirm("Deseja realmente excluir o cliente?");
    if (!confirmar) return;

    this.clienteService.excluir(this.clienteId).subscribe({
      next: () => {
        alert("Cliente excluído com sucesso");
        this.router.navigate(["/"]);
      },
      error: () => {
        this.msg = "Não foi possível excluir o cliente.";
      },
    });
  }

  voltar(): void {
    this.router.navigate(["/"]);
  }
}
