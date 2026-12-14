@echo off
REM Abre o site da GT Boost em um servidor local (necessário para a fonte e os caminhos funcionarem).
REM Requer Node.js instalado (o mesmo usado pelo Claude Code).
cd /d "%~dp0public_html"
echo Abrindo http://localhost:8080 ... (feche esta janela para parar)
npx --yes http-server -p 8080 -c-1 -o
