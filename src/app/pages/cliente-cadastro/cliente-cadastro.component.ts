import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { ClienteRequest } from "../../models/cliente.model";
import { ClienteService } from "../../services/cliente.service";

@Component({
    selector: "app-cliente-cadastro",
    templateUrl: "./cliente-cadastro.component.html",
    styleUrls: ["./cliente-cadastro.component.scss"],
    imports: [FormsModule]
})
export class ClienteCadastroComponent {
  msg = "";
  tipoPessoa: ClienteRequest["tipoPessoa"] = "PF";
  nomeRazaoSocial = "";
  cpfCnpj = "";
  pais = "Brasil";
  uf = "";
  cidade = "";
  endereco = "";
  telefone = "";

  constructor(private clienteService: ClienteService, private router: Router) {}

  salvar(): void {
    this.msg = "";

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

    const tamanhoDocumento = this.tipoPessoa === "PF" ? 11 : 14;
    if (payload.cpfCnpj.length !== tamanhoDocumento) {
      this.msg = `${this.tipoPessoa === "PF" ? "CPF" : "CNPJ"} deve conter ${tamanhoDocumento} dígitos.`;
      return;
    }
    if (payload.uf.length !== 2) {
      this.msg = "UF deve conter 2 caracteres.";
      return;
    }
    if (payload.telefone && payload.telefone.length > 20) {
      this.msg = "Telefone deve ter no máximo 20 dígitos.";
      return;
    }

    this.clienteService.salvar(payload).subscribe({
      next: () => {
        alert("Cliente cadastrado com sucesso");
        this.router.navigate(["/"]);
      },
      error: (erro) => {
        this.msg = erro.error?.message || "Não foi possível cadastrar o cliente.";
      },
    });
  }

  voltar(): void {
    this.router.navigate(["/"]);
  }
}
