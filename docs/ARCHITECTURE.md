# Arquitetura

## Hoje (V1): site estático
- HTML semântico + CSS + JavaScript sem dependências, sem etapa de build.
- Servidor: Apache via cPanel (`.htaccess` com HTTPS, cabeçalhos, cache, compressão).
- Fonte e imagens auto-hospedadas. Nenhum script de terceiros.
- Peso da homepage (v0.4.0): HTML 78 KB, CSS 89 KB, JS 55 KB, fonte 90 KB. Com gzip: HTML 19 KB, CSS 19 KB, JS 17 KB.

### Por que não Next.js agora
A hospedagem escolhida é compartilhada (cPanel, CloudLinux, PHP e MySQL). A página de dúvidas dela não menciona Node.js e orienta consultar o suporte para "outras opções". Um site estático entrega a melhor performance e SEO possíveis nesse ambiente e pode ser publicado hoje.

## Fase 2: plataforma (área do cliente, admin, pagamentos)
Precisa de backend, banco, autenticação e webhooks. Duas rotas, ainda em aberto (ver `DECISIONS.md` D-002):

**Rota A — PHP na própria hospedagem**
- PHP 8 + MySQL, framework leve (Laravel ou Slim).
- Prós: custo baixo, mesma hospedagem. Contras: fila/tarefas assíncronas limitadas, deploy menos automatizado.

**Rota B — Next.js + Supabase**
- Site público continua estático (ou exportado) no cPanel; app em `app.gtboost.com.br` numa plataforma Node (Vercel ou VPS) com Supabase (PostgreSQL, Auth, Storage, RLS).
- Prós: stack moderna, autenticação e permissões prontas, escalável. Contras: segundo fornecedor e custo mensal.

Recomendação inicial: **Rota B**, pela segurança pronta (RLS, Auth) e pela automação com IA prevista. Confirmar custos antes.

## Módulos previstos
- Público: páginas, blog, consulta de domínio, configurador.
- Cliente: projetos, status, prazos calculados a partir dos marcos contratuais, briefing com rascunho salvo, arquivos, aprovação de layout, contratos, pagamentos, domínio, hospedagem, chamados, relatórios de SEO, histórico.
- Admin: leads, clientes, projetos, planos e preços (fonte única), contratos, financeiro, MRR, conversão, ticket médio, tarefas, chamados.
- Automação (fase 12): briefing → classificação de segmento → estrutura de páginas → conteúdo inicial → metadados → validação → aprovação humana → publicação.

## Ambientes
Desenvolvimento (local) · Homologação (subdomínio protegido por senha, `noindex`) · Produção. Variáveis em `.env` (modelo em `.env.example`), nunca no Git.
