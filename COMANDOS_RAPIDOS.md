# 🚀 Comandos Rápidos - Deploy Vercel

## Setup Inicial (Uma vez apenas)

```bash
# 1. Instalar Git (se não tiver)
# Windows: https://git-scm.com/download/win
# Mac: brew install git
# Linux: sudo apt install git

# 2. Configurar Git
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# 3. Instalar Node.js (opcional, para Vercel CLI)
# Download: https://nodejs.org
```

---

## Deploy Via GitHub + Vercel (Recomendado)

### Passo 1: Preparar Código
```bash
cd c:\Users\josea\Downloads\clinicafront

git init
git add .
git commit -m "Initial commit - ClínicaSaaS"
```

### Passo 2: Criar Repositório no GitHub
1. Acesse: https://github.com/new
2. Nome: `clinicasaas-frontend`
3. Clique em "Create repository"

### Passo 3: Enviar para GitHub
```bash
# Substitua SEU-USUARIO pelo seu username
git remote add origin https://github.com/SEU-USUARIO/clinicasaas-frontend.git
git branch -M main
git push -u origin main
```

### Passo 4: Deploy na Vercel
1. Vá em: https://vercel.com/new
2. Login com GitHub
3. Selecione "clinicasaas-frontend"
4. Clique em "Deploy"

✅ **Pronto! Sua app estará online!**

---

## Deploy Via Vercel CLI

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Deploy
cd c:\Users\josea\Downloads\clinicafront
vercel --prod
```

✅ **Pronto! URL será exibida no terminal!**

---

## Atualizar Deploy (Após Alterações)

### Via GitHub (Auto-deploy)
```bash
git add .
git commit -m "Descrição das alterações"
git push
```
✨ **Deploy automático acontece!**

### Via CLI
```bash
vercel --prod
```

---

## Script Automatizado

### Windows
```bash
# Execute o script
deploy.bat
```

### Mac/Linux
```bash
# Dar permissão
chmod +x deploy.sh

# Execute o script
./deploy.sh
```

---

## URLs Após Deploy

Sua aplicação estará disponível em:
```
https://clinicasaas-frontend.vercel.app
https://clinicasaas-frontend-seu-usuario.vercel.app
```

Páginas:
```
/                    → Navegação (página inicial)
/login               → Login
/index               → Dashboard
/agenda              → Agenda
/pacientes           → Pacientes
/prontuario          → Prontuário
/financeiro          → Financeiro
/telemedicina        → Telemedicina
/configuracoes       → Configurações
```

---

## Configurar Domínio Próprio

```bash
# 1. No Dashboard da Vercel
# Settings → Domains → Add

# 2. Adicione seu domínio
clinicasaas.com.br

# 3. Configure DNS conforme instruções
# (A record, CNAME, etc.)
```

---

## Variáveis de Ambiente (Se necessário)

```bash
# No Dashboard da Vercel
# Settings → Environment Variables → Add

# Exemplos:
API_URL=https://api.clinicasaas.com
GOOGLE_CLIENT_ID=seu-client-id
MICROSOFT_CLIENT_ID=seu-client-id
```

---

## Comandos Úteis

```bash
# Ver projetos
vercel list

# Ver logs
vercel logs

# Remover projeto
vercel remove clinicasaas-frontend

# Ver informações
vercel inspect

# Rollback para deploy anterior
vercel rollback

# Promover preview para produção
vercel promote
```

---

## Troubleshooting

### Erro: "git: command not found"
```bash
# Instale o Git:
# Windows: https://git-scm.com/download/win
# Mac: brew install git
# Linux: sudo apt install git
```

### Erro: "Permission denied (publickey)"
```bash
# Gere uma chave SSH
ssh-keygen -t ed25519 -C "seu@email.com"

# Adicione ao GitHub
# Settings → SSH and GPG keys → New SSH key
```

### Erro: "vercel: command not found"
```bash
# Reinstale Vercel CLI
npm install -g vercel

# Ou use npx
npx vercel --prod
```

### Deploy Falhou
```bash
# 1. Veja os logs no dashboard da Vercel
# 2. Verifique o arquivo vercel.json
# 3. Limpe o cache: Settings → General → Clear Cache
```

---

## Checklist Pré-Deploy

- [ ] Código testado localmente
- [ ] Git instalado e configurado
- [ ] Conta no GitHub criada
- [ ] Conta na Vercel criada (login com GitHub)
- [ ] Arquivos `.gitignore` e `vercel.json` presentes
- [ ] CDN links funcionando (Tailwind, Chart.js)

---

## Checklist Pós-Deploy

- [ ] Acesse a URL da Vercel
- [ ] Teste todas as páginas
- [ ] Verifique console (F12) por erros
- [ ] Teste responsividade (mobile)
- [ ] Configure domínio customizado (opcional)
- [ ] Adicione variáveis de ambiente (se necessário)

---

## Links Rápidos

- **Dashboard Vercel**: https://vercel.com/dashboard
- **Novo Deploy**: https://vercel.com/new
- **Documentação**: https://vercel.com/docs
- **GitHub**: https://github.com
- **Status Vercel**: https://vercel-status.com

---

## Suporte

- 📚 **Documentação Completa**: Veja `DEPLOY.md`
- ⚡ **Deploy Rápido**: Veja `README_VERCEL.md`
- 🎥 **Tutorial Vercel**: https://vercel.com/docs/concepts/get-started

---

## Exemplo Completo (Copy & Paste)

```bash
# 1. Preparar código
cd c:\Users\josea\Downloads\clinicafront
git init
git add .
git commit -m "Initial commit"

# 2. Criar repo no GitHub (pelo navegador)
# https://github.com/new

# 3. Conectar e enviar (substitua SEU-USUARIO)
git remote add origin https://github.com/SEU-USUARIO/clinicasaas-frontend.git
git branch -M main
git push -u origin main

# 4. Deploy (pelo navegador)
# https://vercel.com/new

# OU via CLI
npm install -g vercel
vercel login
vercel --prod

# ✅ Pronto!
```

---

## Resultado Final

Após executar os comandos, você terá:

✅ Código versionado no GitHub  
✅ Deploy automático configurado  
✅ Aplicação online na Vercel  
✅ HTTPS habilitado  
✅ CDN global  
✅ URL pública funcionando  

---

**🎉 Sua plataforma online em menos de 10 minutos!**

**Dúvidas?** Consulte `DEPLOY.md` para guia detalhado.
