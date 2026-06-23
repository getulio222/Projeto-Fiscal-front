# Projeto Fiscal — Front-end

Aplicação web do Projeto Fiscal para gerenciamento de clientes. O front-end foi desenvolvido com Angular 19, consome uma API REST e utiliza o Keycloak para autenticação, renovação de token e autorização baseada em perfis de acesso.

## Funcionalidades

- Autenticação centralizada pelo Keycloak com PKCE (`S256`)
- Inclusão e alteração de clientes
- Consulta por CPF ou CNPJ
- Listagem por nome/razão social ou CPF/CNPJ
- Exclusão de clientes
- Suporte a pessoas físicas (`PF`) e jurídicas (`PJ`)
- Envio automático do token Bearer nas requisições à API
- Proteção de rotas e ações conforme o perfil do usuário

## Perfis de acesso

| Operação | `ADMIN` | `OPERADOR` | `CONSULTA` |
| --- | :---: | :---: | :---: |
| Incluir cliente | ✓ | ✓ | — |
| Alterar cliente | ✓ | ✓ | — |
| Consultar cliente | ✓ | ✓ | ✓ |
| Listar clientes | ✓ | ✓ | ✓ |
| Excluir cliente | ✓ | — | — |

Os perfis devem ser cadastrados como **realm roles** no Keycloak e atribuídos aos usuários.

## Tecnologias

- Angular 19.2
- TypeScript 5.8
- RxJS 7.8
- Keycloak JS 26.2
- SCSS
- Jasmine e Karma

## Pré-requisitos

- Node.js `18.19.1+`, `20.11.1+` ou `22+`
- npm 8 ou superior
- API do Projeto Fiscal disponível
- Servidor Keycloak configurado

## Configuração local

As URLs dos serviços e os dados do cliente Keycloak ficam em [`src/environments/environment.ts`](src/environments/environment.ts):

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080',
  keycloak: {
    url: 'http://localhost:8180',
    realm: 'projeto-fiscal',
    clientId: 'projeto-fiscal-front',
  },
};
```

Para executar com a configuração padrão, prepare o Keycloak com:

- Realm: `projeto-fiscal`
- Client ID: `projeto-fiscal-front`
- Cliente público, com Standard Flow habilitado
- Valid redirect URI: `http://localhost:4200/*`
- Valid post logout redirect URI: `http://localhost:4200/*`
- Web origin: `http://localhost:4200`
- Realm roles: `ADMIN`, `OPERADOR` e `CONSULTA`

A API deve aceitar tokens emitidos por esse realm e permitir requisições CORS originadas de `http://localhost:4200`.

## Instalação e execução

```bash
git clone https://github.com/getulio222/Projeto-Fiscal-front.git
cd Projeto-Fiscal-front
npm ci
npm start
```

A aplicação ficará disponível em [http://localhost:4200](http://localhost:4200). Ao acessar uma rota protegida, o usuário será direcionado ao Keycloak para autenticação.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento em `localhost:4200` |
| `npm run build` | Gera o build de produção em `dist/projeto-fiscal-front` |
| `npm test` | Executa os testes unitários com Karma e Jasmine |

## Integração com a API

O front-end usa como base `${apiBaseUrl}/api/v1/clientes` e espera os seguintes recursos:

| Método | Endpoint | Uso |
| --- | --- | --- |
| `POST` | `/api/v1/clientes` | Cadastrar cliente |
| `GET` | `/api/v1/clientes` | Listar todos os clientes |
| `GET` | `/api/v1/clientes/cpf-cnpj/{documento}` | Consultar por CPF/CNPJ |
| `GET` | `/api/v1/clientes/nome?valor={nome}` | Consultar por nome/razão social |
| `PUT` | `/api/v1/clientes/{id}` | Atualizar cliente |
| `DELETE` | `/api/v1/clientes/{id}` | Excluir cliente |

O contrato de cliente contém os campos `tipoPessoa`, `nomeRazaoSocial`, `cpfCnpj`, `pais`, `uf`, `cidade`, `endereco` e `telefone`. Nas respostas, também é esperado o campo `id`.

## Estrutura principal

```text
src/
├── app/
│   ├── models/       # Contratos de dados
│   ├── pages/        # Login, home e operações de clientes
│   ├── security/     # Guard de rotas e interceptor HTTP
│   └── services/     # Autenticação e integração com a API
└── environments/     # URLs e parâmetros do ambiente
```

## Fluxo de autenticação

Na inicialização, a aplicação verifica se já existe uma sessão no Keycloak. Quando necessário, redireciona o usuário para o login. Após a autenticação, o interceptor renova o token antes de expirar e adiciona `Authorization: Bearer <token>` às chamadas HTTP. As rotas e os botões disponíveis são filtrados pelas realm roles do usuário.
