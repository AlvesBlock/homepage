# Carlos Alves — Professional Portfolio

Portfólio bilíngue (pt-BR e inglês) de engenharia de software, soluções mobile, GovTech, produtos independentes, IA e dados.

## Desenvolvimento
Node.js 22+; `npm ci`; `npm run dev`.
`npm run validate` verifica ESLint, TypeScript, regras dos jogos e export estático. Netlify publica apenas `out/`; nenhum backend é necessário. Caminhos: `/` e `/en/`.

Para testar os fluxos reais no Chromium: `npx playwright install chromium` e `npm run test:e2e` após `npm run build`.

## Estrutura
- `components/portfolio.tsx`: conteúdo e layout do site.
- `lib/content.ts`: catálogo, formação, competências, links públicos.
- `components/game-lab.tsx`: registro extensível dos dois jogos originais.
- `lib/game-logic.mjs`: regras puras e testáveis.
- `docs/PUBLICATION_POLICY.md`: política obrigatória de publicação.

Os jogos usam valores fictícios, não acessam serviços externos nem coletam dados. O tema é uma preferência local do navegador.

## Publicação
Antes de integrar as mudanças: revisar conteúdo e autorização, testar preview Netlify e links públicos. A exportação estática substitui o antigo deploy Next server-side. Verifique se o painel Netlify não sobrescreve o comando, a pasta de publicação ou a configuração do Node. O site não contém URLs privadas nem demonstrações ao vivo de sistemas operacionais. Não habilitar o link Connect City antes de validação de HTTPS/segurança.
