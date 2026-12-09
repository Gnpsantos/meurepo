# Controle de Gastos

Aplicativo web para registrar e acompanhar gastos pessoais.

> **Status:** MVP. Já dá para cadastrar gastos, ver a lista por mês e o total por categoria, com os dados salvos no navegador.

## Stack

- [React 19](https://react.dev/) com [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) para desenvolvimento e build
- [Vitest](https://vitest.dev/) para testes
- [oxlint](https://oxc.rs/docs/guide/usage/linter) para lint

## Pré-requisitos

- Node.js 20.19 ou mais recente (testado com Node 22)
- npm

## Como rodar

```bash
npm install       # instala as dependências
npm run dev       # servidor de desenvolvimento em http://localhost:5173
npm run build     # verifica os tipos e gera a versão de produção em dist/
npm run preview   # serve a build de produção localmente
npm test          # roda os testes uma vez
npm run lint      # roda o lint
```

## Estrutura

```
src/
  main.tsx          # ponto de entrada do React
  App.tsx           # tela principal
  index.css         # estilos globais
  features/         # funcionalidades do app (ex.: features/gastos/)
  utils/            # funções utilitárias (ex.: formatação de moeda)
```

Cada funcionalidade fica em sua própria pasta dentro de `src/features/`, com seus componentes, hooks e testes juntos. Testes ficam ao lado do código, com o sufixo `.test.ts` ou `.test.tsx`.

## Suposições

Estas decisões foram tomadas sem confirmação e podem ser revistas:

- **Só front-end, sem servidor.** Os dados devem ficar no `localStorage` do navegador por enquanto, sem login nem banco de dados.
- **Moeda em reais (BRL)** e formatação no padrão brasileiro (`pt-BR`).
- **Uso pessoal, um usuário só.**
- **Sem biblioteca de UI** (CSS simples) e sem roteamento por enquanto.
- **npm** como gerenciador de pacotes.

- **Categorias fixas:** Alimentação, Transporte, Moradia, Saúde, Lazer, Educação, Outros.
- **Valores guardados em centavos** (inteiros), para evitar erros de arredondamento. Chave no `localStorage`: `controle-gastos:gastos`.

## Funcionalidades

- Cadastro de gastos (valor, data, categoria, descrição), com validação do valor (aceita `12,50` ou `1.234,56`)
- Lista de gastos filtrada por mês, com opção de remover
- Total por categoria e total do mês
- Persistência no `localStorage`

## Próximos passos

- Editar um gasto
- Categorias personalizadas
- Exportar e importar os dados
