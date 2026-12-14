# Design system — GT Boost (V1, provisório)

Fonte da verdade: variáveis em `public_html/assets/css/main.css` (`:root`).

## Conceito
Inspirado na linguagem do Reel de referência (objeto 3D protagonista, tipografia gigante atrás, alternância claro/escuro), adaptado ao que a GT Boost vende: **um site que se monta**. O hero mostra um site explodido em camadas que se encaixam conforme o visitante rola a página. É o único momento de movimento automático/decorativo; o resto é sóbrio.

## Cores
| Token | Hex | Uso |
|---|---|---|
| Noite `--noite` | #05070B | Fundo principal |
| Abismo `--abismo` | #0B1120 | Superfícies, seções alternadas |
| Giz `--giz` | #F8FAFC | Texto em fundo escuro |
| Névoa `--nevoa` | #94A3B8 | Texto secundário |
| Névoa 2 `--nevoa-2` | #8291A7 | Notas pequenas (contraste ≥ 5,4:1) |
| Boost `--boost` | #2563FF | Ação principal (botões, destaques) |
| Faísca `--faisca` | #00D9FF | Sinal: foco, indicadores, rótulos de dado. Nunca em grandes áreas |
| Papel `--papel` | #EEF2F7 | Seções claras (portfólio, planos, domínio) |
| Tinta `--tinta` | #0B1120 | Texto em fundo claro |

Alternativa avaliada: verde elétrico. Não adotada porque escuro + verde ácido é hoje um padrão muito repetido em sites gerados por IA,. Se quiser testar, troque `--boost` e `--faisca`.

## Tipografia
Uma família: **Archivo** variável (licença OFL), auto-hospedada, eixos de peso 100–900 e largura 62–125%. A personalidade vem da largura:
- Display: largura 62–68%, peso 800–900, entrelinha 0,8–0,94 (títulos, palavra gigante BOOST).
- Texto: largura 100%, peso 400, entrelinha 1,6.
- Interface: largura 104–112%, peso 560–650 (botões, rótulos curtos).

Escala: `--t-giant` até 26rem · `--t-h1` 2,6–5,75rem · `--t-h2` 2,2–4,25rem · `--t-h3` 1,35–1,75rem · `--t-lead` 1,075–1,25rem · corpo 1rem · `--t-small` 0,875rem · `--t-micro` 0,78rem.
Linhas de texto limitadas a ~60–68 caracteres.

## Espaçamento
Base 4px: `--s1` 4 · `--s2` 8 · `--s3` 12 · `--s4` 16 · `--s5` 24 · `--s6` 32 · `--s7` 48 · `--s8` 64 · `--s9` 96 · `--s10` 144. Margem lateral `--pad` fluida (20–56px). Largura máxima 1320px.

## Raios (por hierarquia)
Controles 999px (pílula) · painéis 14px · molduras 22px.

## Componentes
Botão (primário, fantasma, pequeno) · header fixo com blur ao rolar · menu mobile em tela cheia · abas acessíveis (setas, Home, End) · filtros com `aria-pressed` · moldura de dispositivo com container queries · mini-site conceitual · cartão de plano (normal e destaque) · tabela comparativa em `<details>` · painel de relatório com gráfico SVG · campo de domínio · FAQ em `<details>` · configurador com chips.

## Logo
- `assets/img/gt-symbol.svg` — símbolo: o arco do G se abre e sua barra interna vira o T, que avança para fora do arco (impulso). Sem foguete.
- `gt-boost-logo-horizontal.svg` (fundo escuro) e `-dark.svg` (fundo claro) — texto convertido em curvas.
- `gt-boost-logo-reduzida.svg` — símbolo em placa, usado no favicon.

## Movimento
v0.2 (Reel 2): partículas conectadas no hero (canvas, pausa fora da tela), fragmentos de código que convergem para o site conforme o scroll, selo circular girando com o scroll, faixa cinética (palavras gigantes + chips técnicos em sentidos opostos), títulos revelados palavra por palavra, barra de leitura, spotlight seguindo o cursor, tilt 3D nos dispositivos, botões magnéticos, gráfico que se desenha, placeholder digitando. Somente `transform`/`opacity`, sem bibliotecas.

- Hero: `--p` (0→1) controlado pelo scroll monta as camadas; inclinação leve segue o mouse (só ponteiro fino).
- Entrada da página: uma sequência única no hero.
- Bento interativo, terminal, prévia ao vivo e apresentação "Projetos no ar" (ver `DECISIONS.md` D-011 e D-013).
- gtboost studio (v0.4): linha do tempo com cabeçote arrastável, cortes entre cenas, zoom lento no notebook calculado por JS; toca só quando visível; parado com movimento reduzido.
- Etapas (v0.4): número grande fixo com troca em flip, barra de progresso e filete em degradê no passo ativo. Passos inativos esmaecem pela cor (contraste AA).
- Resposta a ações: abas, filtros, troca de dispositivo, FAQ.
- `prefers-reduced-motion`: tudo estático, site já montado.

## Evitar
Gradientes exagerados, cards repetidos para tudo, rótulos em caixa-alta, emojis como identidade, fotos de banco clichês, animação sem função.
