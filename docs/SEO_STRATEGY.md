# Estratégia de SEO

## Já implementado na homepage
Title e description únicos · canonical · Open Graph e Twitter card · `lang="pt-BR"` · um H1 · hierarquia H2/H3 · dados estruturados (Organization, WebSite, Service, FAQPage) · robots.txt · sitemap.xml · 404 com `noindex` · imagens leves · fonte auto-hospedada com preload · JS mínimo e adiado · conteúdo todo no HTML (indexável sem JS).

## Arquitetura de páginas (por intenção de busca)
| URL | Intenção principal | Cluster |
|---|---|---|
| `/` | marca + criação de sites | — |
| `/criacao-de-sites/` | contratar criação de site | Sites (pilar) |
| `/criacao-de-landing-pages/` | landing page | Sites |
| `/sites-para-empresas/` | site institucional | Sites |
| `/planos/` | preço / comparação | Sites |
| `/portfolio/` | prova de trabalho | Sites |
| `/seo/` | contratar SEO | SEO (pilar) |
| `/seo-local/` | aparecer no mapa | SEO |
| `/seo-tecnico/` | auditoria técnica | SEO |
| `/consultoria-seo/` | consultoria | SEO |
| `/registro-de-dominio/` | como registrar .com.br | Infra |
| `/hospedagem-de-sites/` | qual hospedagem | Infra |
| `/segmentos/` + `/sites-para-{medicos,dentistas,advogados,corretores,imobiliarias,contadores}/` | site para profissão X | Segmentos |
| `/blog/` | dúvidas informativas | Todos |
| `/sobre/`, `/contato/` | marca | — |
| `/contratar/`, `/login/`, `/cadastro/`, `/painel/` | app | `noindex` |

Unificar `/sites-profissionais/` com `/criacao-de-sites/` para evitar canibalização (mesma intenção).
Não criar páginas por cidade sem conteúdo local real.

## Palavras-chave iniciais (a validar com dados)
Volumes **não** foram estimados. Validar no Semrush e no Planejador do Google Ads antes de priorizar:
criação de sites · criar site profissional · site para empresa · landing page · quanto custa um site · site para médico · site para dentista · site para advogado · site para imobiliária · site para contador · agência de SEO · SEO local · consultoria SEO · registrar domínio .com.br.

## Cuidados de segmento
- Médicos e clínicas: publicidade segue a Resolução CFM 2.336/2023.
- Advogados: publicidade segue o Provimento 205/2021 da OAB.
- Dentistas: normas do CFO.
Conferir a versão vigente antes de escrever cada página.

## Próximos passos técnicos
1. Search Console (propriedade de domínio) + envio do sitemap.
2. GA4 via GTM **somente após** banner de consentimento.
3. Breadcrumbs + `BreadcrumbList` nas páginas internas.
4. Imagens reais em AVIF/WebP com `width`/`height`.
5. Monitorar Core Web Vitals (CrUX/PageSpeed) depois do lançamento.
