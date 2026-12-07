# AGENTS.md

Orientações para agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

O devnews-ia é uma implementação do [TabNews](https://www.tabnews.com.br) para o [curso.dev](https://curso.dev), construída com agentes de IA. É um projeto acadêmico: em caso de dúvida sobre o comportamento esperado de uma funcionalidade, o TabNews é a referência.

## Stack

- Next.js com App Router: as rotas ficam em `src/app/`
- React
- TypeScript em modo `strict`
- Vitest (testes de integração)
- ESLint (`eslint-config-next` com Core Web Vitals, TypeScript e `eslint-config-prettier`)
- Prettier
- Husky e `lint-staged` (hook de `pre-commit` que executa ESLint e Prettier nos arquivos em stage)
- GitHub Actions: em cada pull request, executa `.github/workflows/lint.yml` (`npm run lint` e `npm run format:check`) e `.github/workflows/test.yml` (`npm test`)
- Node.js na versão definida em `.nvmrc` (usada também pelo CI)
- npm como gerenciador de pacotes

As versões e os scripts disponíveis estão em `package.json`.

## Estrutura

- `src/app/`: rotas, layouts e estilos globais, seguindo as convenções de arquivo do App Router.
- `src/components/`: componentes reutilizáveis. São Server Components por padrão; use `"use client"` apenas quando o componente precisar do navegador.
- `src/lib/`: acesso a dados e funções sem interface, como as chamadas à API do TabNews.
- `tests/`: testes automatizados com Vitest.
- Importe a partir de `src/` com o alias `@/`, como em `@/lib/tabnews`.
- `next.config.ts` ativa `experimental.inlineCss`: o CSS é embutido no HTML para não bloquear a renderização. Mantenha o CSS global enxuto.

## Comandos

```bash
npm install          # instala as dependências e configura os hooks do Husky (via prepare)
npm run dev          # inicia o servidor de desenvolvimento
npm run build        # gera o build de produção
npm run start        # serve o build de produção
npm test             # gera o build, sobe o servidor, executa os testes e encerra o servidor
npm run lint         # executa o ESLint
npm run format       # formata os arquivos com Prettier
npm run format:check # verifica a formatação com Prettier
npx tsc --noEmit     # verifica os tipos
```

## Convenções

- Interface, textos e mensagens de commit em português do Brasil.
- Mensagens de commit na terceira pessoa do presente, como em `Adiciona página inicial`.
- Componentes de página e de layout são exportados com `export default function`.
- Sempre crie uma nova branch a partir da `master` para novas alterações, em vez de trabalhar diretamente na `master`.

## Atenção

- Esta versão do Next.js pode divergir do que você conhece. Antes de usar uma API do framework, consulte a documentação instalada em `node_modules/next/dist/docs/`.
- `LayoutProps` e os demais tipos de rota são gerados pelo Next.js em `.next/types/`, e `next-env.d.ts` também é gerado. Nenhum deles é versionado, então a verificação de tipos depende de `npm run dev`, `npm run build` ou `npx next typegen` terem sido executados antes.
- A versão do Next.js é fixada de forma exata por decisão do projeto. Não atualize dependências sem pedido explícito.
- Por ser um projeto acadêmico, vulnerabilidades conhecidas em dependências não são uma preocupação. Não sugira atualizações por esse motivo.

## Manutenção desta documentação

**Mantenha este arquivo sempre alinhado à realidade do projeto.** Sempre que uma mudança tornar algo aqui incorreto ou incompleto (stack, comandos, estrutura, convenções), atualize este arquivo na mesma tarefa.

- `AGENTS.md` e `CLAUDE.md` têm o mesmo conteúdo: ao alterar um, aplique a alteração ao outro. A única diferença é que `CLAUDE.md` é voltado a uma ferramenta específica, e este arquivo não menciona nenhuma.
- Registre aqui, e não apenas em memórias ou contextos privados da sua ferramenta, os fatos duradouros que qualquer pessoa ou agente precise conhecer.
- Inclua apenas informações duradouras. Não registre o que envelhece rápido, como status de tarefas, progresso, números de versão ou listas que podem ser obtidas do próprio código.
