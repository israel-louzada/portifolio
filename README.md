# Portfólio — Israel Louzada

Site estático (HTML + CSS), sem build. Abra `index.html` no navegador para testar.

## Como editar
- Textos: `index.html` (procure o nome do projeto). Itens em destaque azul claro (`class="pend"`) são pendências.
- Cores e fontes: variáveis no topo de `css/style.css`.
- Imagens: `assets/img/` (use .webp, até ~1600 px de largura).
- Novo projeto: copie um bloco `<article class="proj">` e troque textos e imagens.
- Contato: edite a seção `#contato`; LinkedIn e GitHub estão num comentário pronto para ativar. Links usam `<a href="https://...">texto</a>`.

## Publicar no GitHub Pages
1. Crie um repositório público (ex.: `portfolio`) no GitHub.
2. Envie o conteúdo desta pasta (Add file > Upload files).
3. Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.
4. O site fica em `https://SEU-USUARIO.github.io/portfolio/` em alguns minutos.

## Verificação anti-robô
A conta na seção de contato esconde o e-mail de robôs simples, mas não é um captcha real. Para um captcha de verdade, use um formulário com Formspree ou Web3Forms, que oferecem hCaptcha/reCAPTCHA.

## Projeto web: Brasa Burger

Aplicação demonstrativa para uma hamburgueria, com site público para consulta do cardápio e montagem de pedidos via WhatsApp, além de painel administrativo para acompanhar pedidos, indicadores e filtros por status, pagamento e data.

- **Site:** https://brasa-burger-api.israel-louzada-eletronica.workers.dev/
- **Painel administrativo:** https://brasa-burger-api.israel-louzada-eletronica.workers.dev/admin/
- **Tecnologias:** HTML, CSS, JavaScript, API e Cloudflare Workers.
- **Nota:** a integração com gateway de pagamento on-line não está habilitada nesta versão.

