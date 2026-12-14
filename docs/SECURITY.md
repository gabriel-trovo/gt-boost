# Segurança e LGPD

## Implementado (V1)
- HTTPS obrigatório e HSTS (`.htaccess`).
- Content-Security-Policy restrita: só recursos próprios; script inline único liberado por hash; `connect-src` apenas para `rdap.registro.br`.
- `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.
- Listagem de diretórios desativada; arquivos ocultos e `.md/.env/.sql/.log/.bak` bloqueados (exceto `.well-known`, necessário para o SSL).
- Nenhum script de terceiros, nenhum cookie, nenhum dado armazenado.
- Entrada da consulta de domínio validada e escapada antes de aparecer na tela.
- Links externos com `rel="noopener"`.

## Proxy do PageSpeed (`api/pagespeed.php`)
- Chave só no servidor, em `gtboost-config.php` fora do public_html.
- Aceita apenas GET e domínios públicos (rejeita IP, localhost e nomes inválidos), evitando uso como proxy aberto.
- Limite de 5 testes por IP a cada 10 minutos; cache de 1 hora por URL.
- Devolve só notas e métricas resumidas, nunca a resposta bruta do Google.

## Ao mexer na CSP
Hash do script inline do `<head>`: `sha256-Du+OJKJSbdUgz5nrHeWWINvez6XKDDU/tyj/5c2uvwo=`. Se mudar esse script, recalcule o hash. Ao adicionar GA4/GTM, inclua `https://www.googletagmanager.com` e `https://*.google-analytics.com` nas diretivas certas.

## Para a fase de plataforma
- Autenticação com provedor confiável (Supabase Auth ou equivalente), senhas com hash forte, 2FA para o admin.
- Permissões por papel (cliente, admin) e Row Level Security no banco.
- Validação de dados no servidor; consultas parametrizadas (SQL injection); escape de saída (XSS); CSRF em formulários com sessão.
- Rate limiting em login, formulários e consulta de domínio via backend.
- Uploads: tipo e tamanho validados, armazenamento fora da raiz pública, nomes aleatórios.
- Segredos só em variáveis de ambiente do servidor. Nunca no frontend, nunca no Git.
- Nunca armazenar cartão (tokenização do provedor). Nunca pedir senha do Registro.br.
- Logs de auditoria para ações administrativas e financeiras.
- Backups automáticos e teste de restauração.
- Ambientes separados; homologação com `noindex` e senha.

## LGPD
- Minimização: pedir só o necessário em cada etapa.
- Base legal registrada para cada tratamento (contrato, consentimento, obrigação legal).
- Consentimento antes de cookies de análise/marketing.
- Fluxos de exportação e exclusão de dados na área do cliente.
- Política de privacidade com dados do controlador (pendente: razão social e CNPJ) e revisão jurídica.
