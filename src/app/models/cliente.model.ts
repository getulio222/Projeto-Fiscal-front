export interface ClienteRequest {
  tipoPessoa: "PF" | "PJ";
  nomeRazaoSocial: string;
  cpfCnpj: string;
  pais: string;
  uf: string;
  cidade: string;
  endereco: string;
  telefone?: string;
}

export interface ClienteResponse extends ClienteRequest {
  id: number;
}
