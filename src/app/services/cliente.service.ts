import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { ClienteRequest, ClienteResponse } from "../models/cliente.model";

@Injectable({ providedIn: "root" })
export class ClienteService {
  private readonly api = `${environment.apiBaseUrl}/api/v1/clientes`;

  constructor(private readonly http: HttpClient) {}

  salvar(dados: ClienteRequest) {
    return this.http.post<ClienteResponse>(this.api, dados);
  }

  listar() {
    return this.http.get<ClienteResponse[]>(this.api);
  }

  buscarPorCpfCnpj(cpfCnpj: string) {
    return this.http.get<ClienteResponse>(`${this.api}/cpf-cnpj/${cpfCnpj}`);
  }

  buscarPorNome(nomeRazaoSocial: string) {
    return this.http.get<ClienteResponse[]>(
      `${this.api}/nome?valor=${encodeURIComponent(nomeRazaoSocial)}`,
    );
  }

  atualizar(id: number, dados: ClienteRequest) {
    return this.http.put<ClienteResponse>(`${this.api}/${id}`, dados);
  }

  excluir(id: number) {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
