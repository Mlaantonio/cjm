# CJM Infocell — site

Site institucional e Área do Cliente da CJM Infocell, feito com Next.js (App Router) e TypeScript.

## Rodando localmente

```bash
cp .env.example .env.local   # e ajuste CJM_API_URL
npm install
npm run dev                  # http://localhost:3000
```

## Estrutura

```
public/                  imagens estáticas (logo, fundo, favicon)
src/app/                 rotas (cada pasta = uma URL)
  page.tsx               página inicial (/)
  entrar/                login (/entrar)
  sair/                  logout (/sair)
  cliente/               área logada (/cliente, /cliente/cadastro, /cliente/senha)
src/components/          componentes reutilizáveis (Header, Footer, ...)
src/lib/                 acesso à CJM API e utilitários
```

## Integração com a CJM API

- O navegador chama `/api/*` no domínio do site e o `next.config.ts` encaminha para `CJM_API_URL`.
  Assim o cookie HttpOnly de sessão fica no domínio do site.
- As páginas da área logada buscam os dados no servidor (`src/lib/api.ts`), repassando o cookie do cliente.
  Se a API responder 401/403, o cliente é mandado para `/entrar`.
