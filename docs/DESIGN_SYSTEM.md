# Refinamento editorial — homepage 2.1

Escopo exclusivamente visual: textos, dados, links, imagens, funcionalidades e regras dos jogos preservados. A identidade usa neutros quentes, azul profundo e tipografia Manrope (local), com contraste nos dois temas. O cabeçalho é compacto; no mobile, a ação de contato também fica na navegação. A estrutura de projetos alterna o destaque editorial (Connect City), três cards ilustrativos e uma grade institucional mais contida. O Developer Lab mantém dois jogos, com linguagem visual própria e controles de 44 px onde aplicável. Não foram adicionados scripts externos, rastreadores, fontes externas nem dependências.

## Fundamentos
- Linear, *A calmer interface for a product in motion* (12/03/2026): https://linear.app/now/behind-the-latest-design-refresh — consistência, redução de ruído, foco no conteúdo.
- Nielsen Norman Group, *5 Principles of Visual Design in UX*: https://www.nngroup.com/articles/principles-visual-design/ — escala, hierarquia e contraste.
- web.dev, *Typography*: https://web.dev/learn/design/typography — texto legível, adaptação à largura e comprimento de linha.
- web.dev, *prefers-reduced-motion*: https://web.dev/articles/prefers-reduced-motion — respeitar a preferência por movimento reduzido.
- Vercel, *Geist Design System*: https://vercel.com/geist/introduction — como referência de consistência, não reprodução do sistema ou de sua identidade.

## Implementação
Tokens semânticos em `app/globals.css` para cor, superfícies, tipografia, raios e largura. O layout foi ajustado de 320 px a 1440 px, com pontos de quebra que reorganizam o conteúdo (não apenas reduzem fontes). Testes preservam os fluxos existentes e verificam ambas as localizações e temas.

## Revisão
Rodar `npm run validate`, `npm run test:e2e` após o build e revisar a prévia Netlify. Não constitui certificação formal de acessibilidade; testar leitores de tela e contraste de todos os estados antes de requisitos específicos de conformidade.

### Identidade da aba (produção)
Favicon original `ca.` em azul profundo, com PNG 64×64 e Apple Touch Icon 180×180; o parâmetro de versão do favicon evita cache da imagem anterior. Nome da aba completo e localizado (PT/EN), compartilhamento e identidade do aplicativo.
