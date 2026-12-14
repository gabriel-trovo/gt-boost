# Decisões técnicas

Registro das decisões de arquitetura e de interface do site. Decisões comerciais (preços, escopo dos planos) ficam fora deste repositório.

## D-001 — Site público em HTML estático (11/12/2026)
Contexto: hospedagem cPanel com PHP/MySQL, sem Node.js documentado; o site precisava ser publicável direto na hospedagem.
Decisão: HTML, CSS e JS puros, sem build e sem dependências.
Consequência: performance e SEO máximos, publicação imediata. Planos ficam definidos em um único lugar (seção `#planos` do `index.html`) até existir backend.

## D-002 — Backend da plataforma (pendente)
Opções em `ARCHITECTURE.md`. Recomendação: Next.js + Supabase em subdomínio `app.`. Aguardando avaliação de custos.

## D-003 — Identidade provisória azul
Paleta do briefing (azul elétrico + ciano) mantida; verde avaliado e descartado nesta versão (ver `DESIGN_SYSTEM.md`). Fonte única Archivo variável, usando o eixo de largura como assinatura.

## D-004 — Hero "site que se monta"
Adaptação da referência (objeto 3D + palavra gigante) usando CSS 3D em vez de Three.js: zero dependências, ~0 KB extra, sem impacto em LCP/CLS.

## D-005 — Contratação via WhatsApp na V1
Sem backend, o configurador monta a mensagem e abre o WhatsApp. Nada é armazenado (sem risco de LGPD nesta fase).

## D-008 — Consulta de domínio via RDAP no navegador
Chamada direta ao `rdap.registro.br` (CORS liberado, testado). Sem backend, sem chave, sem scraping.

## D-010 — Movimento v0.2 (Reel 2, Oakberry)
Do Reel: ingredientes que voam ao redor do produto, palavra gigante com objetos passando, selo circular girando, carrossel de cards. Adaptado com CSS e canvas próprios, sem bibliotecas: fragmentos de código que voam para dentro do site no hero, partículas conectadas que reagem ao cursor, selo giratório ligado ao scroll, faixa cinética com palavras gigantes e chips técnicos, títulos revelados palavra por palavra, spotlight e tilt 3D, gráfico que se desenha, botões magnéticos, placeholder digitando. Tudo desligado com `prefers-reduced-motion`; partículas pausam fora da tela.

## D-011 — Partes interativas (v0.3)
- Bento "Por dentro de um site": moldura arrastável (responsivo), medidor Lighthouse com números reais medidos (99, LCP 2,1 s, CLS 0, TBT 30 ms), interruptor de segurança, prévia do resultado do Google editável, código digitado, caminho do DNS.
- Laboratório em terminal: `audit` (PageSpeed via `api/pagespeed.php`), `dominio` (RDAP do Registro.br), `planos`, `seo`, `contato`, `clear`.
- Prévia ao vivo no configurador, com aba de código HTML gerado.
- Hero menor: título em 3 a 4 linhas, modelo 3D 540 px, scroll do efeito 150vh.

## D-012 — PageSpeed por proxy PHP
A API pública sem chave estava com a cota diária esgotada (testado em 11/12/2026). Para não expor a chave no navegador, o comando `audit` chama `api/pagespeed.php`, que lê a chave de `gtboost-config.php` fora do public_html, limita 5 testes por IP a cada 10 minutos e guarda o resultado por 1 hora. Sem chave, o terminal mostra um aviso e o link para pagespeed.web.dev.

## D-013 — Apresentação "Projetos no ar" (Reel 3)
Referência: Reel @jota.videos (celular em 3D, frases grandes em cortes rápidos, fundo trocando de cor). Feito em HTML/CSS/JS, não em arquivo de vídeo: notebook e celular com capturas reais dos 12 sites, nome gigante ao fundo, selos, cor da marca de cada site, troca a cada 3,8 s. Só roda quando está na tela, pausa com o mouse em cima, tem botão de pausa e fica parado com movimento reduzido. Capturas de 11/12/2026: desktop pelo Chrome (1280 px), celular pelo navegador embutido (560 px). Amil Saúde, Vera Cruz, Select e Assim ficaram só com desktop (a animação de entrada desses sites não completava na captura de celular).
Os modelos conceituais continuam na seção "Modelos por segmento".

## D-015 — Ordem da página, estúdio e etapas em rolagem (11/12/2026)
O configurador "Monte seu site" vira a 2ª seção e os planos sobem para logo depois da faixa cinética, porque são o que o cliente procura primeiro. A apresentação dos projetos passa a ser um estúdio de edição interativo (referência: Reel DgAyIwlBj6j, interface de editor de vídeo) em vez de um vídeo passivo; o visitante escolhe projeto, dispositivo, cor e velocidade, e arrasta a linha do tempo. "Como funciona" segue o padrão de rolagem do hapvidasaudesa.com.br (número grande fixo + passos destacados). Os passos inativos são esmaecidos pela cor, não pela opacidade, para manter o contraste AA. A página termina com um CTA curto em vez de repetir o configurador.
