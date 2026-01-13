#!/bin/bash

echo "================================"
echo "ClínicaSaaS - Deploy na Vercel"
echo "================================"
echo ""

# Verificar se Git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ ERRO: Git não está instalado!"
    echo "Por favor, instale o Git: https://git-scm.com"
    exit 1
fi

echo "[1/5] Inicializando repositório Git..."
if [ ! -d .git ]; then
    git init
    git add .
    git commit -m "Initial commit - ClínicaSaaS Frontend"
    echo "✅ Repositório criado"
else
    echo "✅ Repositório já existe"
fi

echo ""
echo "[2/5] Configuração do GitHub"
echo ""
echo "Por favor, crie um repositório no GitHub:"
echo "1. Acesse: https://github.com/new"
echo "2. Nome: clinicasaas-frontend"
echo "3. Clique em 'Create repository'"
echo ""
read -p "Digite seu username do GitHub: " GITHUB_USER

echo ""
echo "[3/5] Conectando ao GitHub..."
git remote remove origin 2>/dev/null
git remote add origin https://github.com/$GITHUB_USER/clinicasaas-frontend.git
git branch -M main

echo ""
echo "[4/5] Enviando código para GitHub..."
if git push -u origin main; then
    echo "✅ Código enviado para GitHub!"
else
    echo ""
    echo "❌ ERRO ao fazer push. Possíveis soluções:"
    echo "1. Verifique se o repositório foi criado no GitHub"
    echo "2. Configure suas credenciais:"
    echo "   git config --global user.name 'Seu Nome'"
    echo "   git config --global user.email 'seu@email.com'"
    echo "3. Tente executar manualmente: git push -u origin main"
    exit 1
fi

echo ""
echo "[5/5] Deploy na Vercel"
echo ""
echo "Opção 1 - Dashboard (Recomendado):"
echo "1. Acesse: https://vercel.com/new"
echo "2. Faça login com GitHub"
echo "3. Selecione o repositório 'clinicasaas-frontend'"
echo "4. Clique em 'Deploy'"
echo ""
echo "Opção 2 - CLI:"
echo "   npm install -g vercel"
echo "   vercel login"
echo "   vercel --prod"
echo ""

echo "================================"
echo "✅ Setup Completo!"
echo "================================"
echo ""
echo "Repositório: https://github.com/$GITHUB_USER/clinicasaas-frontend"
echo ""
echo "Próximos passos:"
echo "1. Acesse https://vercel.com/new"
echo "2. Importe o repositório"
echo "3. Deploy!"
echo ""
