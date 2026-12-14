# Changelog

## 0.5.0 — 14/12/2026
### Adicionado
- Seção "Por que ter um site, em 25 segundos" (#por-que), entre Projetos no ar e Como funciona: vídeo narrado em motion com três versões (computador 16:9, tablet 3:4, celular 9:16) escolhidas pela largura da tela.
- Player próprio: prévia sem som quando a seção aparece, botão "Assistir com som", capítulos (O cliente procura, O problema, A virada, A GT Boost) com barra de progresso, e tela final com "Montar meu site" e "Assistir de novo". Legenda .vtt e narração em texto. Sem prévia com movimento reduzido ou economia de dados.
- `.htaccess`: tipos MIME e cache para .mp4 e .vtt.
### Alterado
- "Projetos no ar" deixou de ser um editor de vídeo: agora é uma apresentação com os 6 projetos principais (Ever, Hapvida, Reis do Negócio, Porto, Blue, Luca), com avanço automático, setas, pausa e miniaturas com barra de progresso.
### Testes
- Lighthouse mobile 94–95/100/100/100, desktop 100/100/100/100. Sem rolagem horizontal em 390 px, sem erros de console.

## 0.4.0 — 11/12/2026
### Alterado
- Nova ordem da página: hero → **Monte seu site** (2ª seção) → faixa cinética → **Planos** → Projetos no ar → Como funciona → diferenciais → modelos por segmento → segmentos → SEO → laboratório → domínio → FAQ → CTA final.
- "Projetos no ar" virou o **gtboost studio**: biblioteca com os 15 projetos, prévia (notebook + celular), painel de propriedades (dispositivo, cor do fundo, velocidade, camadas) e linha do tempo arrastável com faixas de vídeo, texto e áudio. Teclado: setas, Page Up/Down, Home/End e espaço.
- "Como funciona" no estilo de rolagem do Hapvida ("Do orçamento à carteirinha"): número grande fixo que troca conforme o passo, barra de progresso e passos destacados ao rolar.
- Menu atualizado para a nova ordem.
### Adicionado
- CTA final curto ("Pronto para tirar o seu site do papel?").
### Testes
- Lighthouse mobile 93/100/100/100 (LCP 2,9 s, CLS 0, TBT 150 ms), desktop 100/100/100/100. Sem rolagem horizontal em 390 px, sem erros de console, linha do tempo testada além do fim e com teclado.

## 0.3.1 — 11/12/2026
- Apresentação: Ever, Hapvida e Reis do Negócio na frente, depois Porto, Blue, Luca e os demais (15 projetos). Destaque maior para os três primeiros.
- Planos: retirada a comparação com a média de concorrentes.

## 0.3.0 — 11/12/2026 (sessão 3)
### Removido
- Toda promessa de entrega "em até 5 dias" (site, metadados, dados estruturados, termos, imagem social).
### Alterado
- Hero mais compacto: título menor (3 a 4 linhas), modelo 3D menor, efeito de scroll mais curto.
- Seção de diferenciais virou um bento interativo.
- Portfólio conceitual renomeado para "Modelos por segmento".
### Adicionado
- "Projetos no ar": apresentação em estilo vídeo com os 12 sites reais (notebook + celular em 3D, cortes, selos, cor de cada marca) e lista clicável.
- Laboratório em terminal com `audit` (PageSpeed real via `api/pagespeed.php`), `dominio`, `planos`, `seo`, `contato`.
- Prévia ao vivo do site no configurador, com aba de código.
- `gtboost-config.example.php`.
### Testes
- Lighthouse mobile 97/100/100/100, desktop 100/100/100/100, CLS 0. Proxy PHP testado (sem chave, endereço inválido, IP, localhost). Movimento reduzido e teclado conferidos.

## 0.2.0 — 11/12/2026 (sessão 2)
### Adicionado
- Movimento inspirado no Reel 2: partículas conectadas no hero, fragmentos de código que voam para dentro do site, selo giratório, faixa cinética, títulos revelados palavra por palavra, barra de leitura, spotlight, tilt 3D no portfólio, botões magnéticos, gráfico que se desenha, linha dos 5 dias com preenchimento, promessa "decodificada", placeholder do domínio digitando.
- Preços pela média de mercado: Start R$ 2.200, Pro R$ 4.400, Prime R$ 8.100; SEO Local R$ 1.800/mês, Growth R$ 2.900/mês, Authority R$ 7.000/mês. Barra com a faixa de mercado em cada plano.
- FAQ "Quanto custa", linha de investimento na tabela e `AggregateOffer` nos dados estruturados.

### Testes
- Lighthouse mobile 99/100/100/100 e desktop 100/100/100/100, CLS 0. Sem rolagem horizontal em 390px; modo de movimento reduzido conferido.

## 0.1.0 — 11/12/2026 (sessão 1)
### Adicionado
- Homepage completa em `public_html/index.html` com 11 seções.
- Hero com site em camadas 3D que se monta pelo scroll e reage ao mouse.
- Portfólio conceitual com 6 projetos e troca real entre desktop, tablet e celular (container queries).
- Consulta de domínio .br via RDAP do Registro.br.
- Configurador de pedido que abre o WhatsApp com a mensagem pronta.
- Identidade visual provisória: símbolo GT, logos, favicons, imagem social.
- 404, rascunhos de Política de Privacidade e Termos de Uso.
- `.htaccess`, robots.txt, sitemap.xml, manifest.
- Documentação do projeto e notas da referência visual.

### Testes
- Lighthouse mobile 99/100/100/100 e desktop 100/100/100/100 (performance/acessibilidade/boas práticas/SEO).
- Sem rolagem horizontal em 390px; menu mobile; movimento reduzido; console sem erros.

### Corrigido durante a sessão
- Modelo 3D sobrepondo o título no celular.
- Rolagem horizontal causada pela lista de etapas no mobile.
- Contraste de notas pequenas e de um botão do portfólio; rótulo do controle de páginas; ordem de títulos.
