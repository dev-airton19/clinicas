@echo off
echo ================================
echo ClínicaSaaS - Deploy na Vercel
echo ================================
echo.

REM Verificar se Git está instalado
git --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Git não está instalado!
    echo Por favor, instale o Git: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo [1/5] Inicializando repositório Git...
if not exist .git (
    git init
    git add .
    git commit -m "Initial commit - ClínicaSaaS Frontend"
    echo ✓ Repositório criado
) else (
    echo ✓ Repositório já existe
)

echo.
echo [2/5] Configuração do GitHub
echo.
echo Por favor, crie um repositório no GitHub:
echo 1. Acesse: https://github.com/new
echo 2. Nome: clinicasaas-frontend
echo 3. Clique em "Create repository"
echo.
echo Depois, digite seu username do GitHub:
set /p GITHUB_USER="Username do GitHub: "

echo.
echo [3/5] Conectando ao GitHub...
git remote remove origin 2>nul
git remote add origin https://github.com/%GITHUB_USER%/clinicasaas-frontend.git
git branch -M main

echo.
echo [4/5] Enviando código para GitHub...
git push -u origin main
if errorlevel 1 (
    echo.
    echo ERRO ao fazer push. Possíveis soluções:
    echo 1. Verifique se o repositório foi criado no GitHub
    echo 2. Configure suas credenciais: git config --global user.name "Seu Nome"
    echo 3. Configure seu email: git config --global user.email "seu@email.com"
    echo 4. Tente executar manualmente: git push -u origin main
    pause
    exit /b 1
)

echo ✓ Código enviado para GitHub!

echo.
echo [5/5] Deploy na Vercel
echo.
echo Agora faça o deploy:
echo 1. Acesse: https://vercel.com/new
echo 2. Faça login com GitHub
echo 3. Selecione o repositório "clinicasaas-frontend"
echo 4. Clique em "Deploy"
echo.
echo OU instale o Vercel CLI:
echo    npm install -g vercel
echo    vercel login
echo    vercel --prod
echo.

echo ================================
echo ✓ Setup Completo!
echo ================================
echo.
echo Repositório: https://github.com/%GITHUB_USER%/clinicasaas-frontend
echo.
echo Próximos passos:
echo 1. Acesse https://vercel.com/new
echo 2. Importe o repositório
echo 3. Deploy!
echo.
pause
