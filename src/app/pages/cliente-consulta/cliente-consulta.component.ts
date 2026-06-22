import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { ClienteResponse } from "../../models/cliente.model";
import { ClienteService } from "../../services/cliente.service";

@Component({
    selector: "app-cliente-consulta",
    templateUrl: "./cliente-consulta.component.html",
    styleUrls: ["./cliente-consulta.component.scss"],
    imports: [FormsModule]
})
export class ClienteConsultaComponent {
  cpfCnpj = "";
  msg = "";
  cliente: ClienteResponse | null = null;

  constructor(private clienteService: ClienteService, private router: Router) {}

  buscar(): void {
    this.msg = "";
    this.cliente = null;

    const cpfCnpj = this.cpfCnpj.replace(/\D/g, "");
    if (!cpfCnpj) {
      this.msg = "Informe o CPF/CNPJ para realizar a busca.";
      return;
    }

    this.clienteService.buscarPorCpfCnpj(cpfCnpj).subscribe({
      next: (cliente) => this.cliente = cliente,
      error: () => {
        this.msg = "Cliente não localizado.";
        this.cliente = null;
      },
    });
  }

  voltar(): void {
    this.router.navigate(["/"]);
  }
}
