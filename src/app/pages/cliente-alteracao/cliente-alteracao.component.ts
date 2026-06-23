import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { ClienteRequest } from "../../models/cliente.model";
import { ClienteService } from "../../services/cliente.service";

@Component({
    selector: "app-cliente-alteracao",
    templateUrl: "./cliente-alteracao.component.html",
    styleUrls: ["./cliente-alteracao.component.scss"],
    imports: [FormsModule]
})
export class ClienteAlteracaoComponent {
  cpfCnpjBusca = "";
  msg = "";
  idCliente: number | null = null;
  tipoPessoa: ClienteRequest["tipoPessoa"] = "PF";
  nomeRazaoSocial = "";
  cpfCnpj = "";
  pais = "";
  uf = "";
  cidade = "";
  endereco = "";
  telefone = "";

  constructor(private clienteService: ClienteService, private router: Router) {}

  buscar(): void {
    this.msg = "";

    const cpfCnpj = this.cpfCnpjBusca.replace(/\D/g, "");
    if (!cpfCnpj) {
      this.msg = "Informe o CPF/CNPJ para realizar a busca.";
      return;
    }

    this.clienteService.buscarPorCpfCnpj(cpfCnpj).subscribe({
      next: (cliente) => {
        this.idCliente = cliente.id;
        this.tipoPessoa = cliente.tipoPessoa;
        this.nomeRazaoSocial = cliente.nomeRazaoSocial;
        this.cpfCnpj = cliente.cpfCnpj;
        this.pais = cliente.pais;
        this.uf = cliente.uf;
        this.cidade = cliente.cidade;
        this.endereco = cliente.endereco;
        this.telefone = cliente.telefone || "";
      },
      error: () => {
        this.msg = "Cliente não localizado.";
        this.limparFormulario();
      },
    });
  }

  salvar(): void {
    this.msg = "";

    if (!this.idCliente) {
      this.msg = "Busque um cliente antes de salvar.";
      return;
    }

    const payload: ClienteRequest = {
      tipoPessoa: this.tipoPessoa,
      nomeRazaoSocial: this.nomeRazaoSocial.trim(),
      cpfCnpj: this.cpfCnpj.replace(/\D/g, ""),
      pais: this.pais.trim(),
      uf: this.uf.trim().toUpperCase(),
      cidade: this.cidade.trim(),
      endereco: this.endereco.trim(),
      telefone: this.telefone.replace(/\D/g, ""),
    };
    if (!payload.nomeRazaoSocial || !payload.cpfCnpj || !payload.pais ||
        !payload.uf || !payload.cidade || !payload.endereco) {
      this.msg = "Preencha todos os campos obrigatórios.";
      return;
    }

    this.clienteService.atualizar(this.idCliente, payload).subscribe({
      next: () => {
        alert("Cliente atualizado com sucesso");
        this.router.navigate(["/"]);
      },
      error: () => {
        this.msg = "Não foi possível atualizar o cliente.";
      },
    });
  }

  voltar(): void {
    this.router.navigate(["/"]);
  }

  private limparFormulario(): void {
    this.idCliente = null;
    this.tipoPessoa = "PF";
    this.nomeRazaoSocial = "";
    this.cpfCnpj = "";
    this.pais = "";
    this.uf = "";
    this.cidade = "";
    this.endereco = "";
    this.telefone = "";
  }
}
