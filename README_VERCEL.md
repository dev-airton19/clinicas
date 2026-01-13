# 🚀 Deploy Rápido na Vercel

## Método Mais Rápido (5 minutos)

### 1️⃣ Criar Conta na Vercel
- Acesse: https://vercel.com/signup
- Faça login com GitHub

### 2️⃣ Preparar Código

```bash
cd c:\Users\josea\Downloads\clinicafront

# Inicializar Git
git init
git add .
git commit -m "Initial commit - ClínicaSaaS"
```

### 3️⃣ Criar Repositório no GitHub

1. Vá em: https://github.com/new
2. Nome: `clinicasaas-frontend`
3. Visibilidade: Privado ou Público
4. Clique em **Create repository**

### 4️⃣ Enviar Código

```bash
# Substitua SEU-USUARIO pelo seu username do GitHub
git remote add origin https://github.com/SEU-USUARIO/clinicasaas-frontend.git
git branch -M main
git push -u origin main
```

### 5️⃣ Deploy na Vercel

1. Vá em: https://vercel.com/new
2. Clique em **"Import Git Repository"**
3. Selecione **"clinicasaas-frontend"**
4. Clique em **"Deploy"** (sem alterar nada!)

### 6️⃣ Pronto! 🎉

Sua aplicação estará em:
```
https://clinicasaas-frontend.vercel.app
```

---

## Alternativa: Deploy Sem Git

### Via Vercel CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd c:\Users\josea\Downloads\clinicafront
vercel --prod
```

---

## Atualizar Aplicação

### Após fazer alterações:

```bash
git add .
git commit -m "Descrição das alterações"
git push
```

**Deploy automático acontece!** ✨

---

## URLs Disponíveis

Após o deploy, estas páginas estarão acessíveis:

- `/` - Página inicial (navegação)
- `/login` - Login
- `/index` - Dashboard
- `/agenda` - Agenda
- `/pacientes` - Pacientes
- `/prontuario` - Prontuário
- `/financeiro` - Financeiro
- `/telemedicina` - Telemedicina
- `/configuracoes` - Configurações

---

## Configurar Domínio Próprio

1. No dashboard da Vercel, vá em **Settings** → **Domains**
2. Adicione seu domínio: `clinicasaas.com.br`
3. Configure DNS conforme instruções
4. Pronto! Seu site estará em `https://clinicasaas.com.br`

---

## Grátis!

O plano gratuito da Vercel inclui:

✅ Deploy ilimitado  
✅ 100 GB bandwidth/mês  
✅ HTTPS gratuito  
✅ CDN global  
✅ Domínio customizado  

---

## Precisa de Ajuda?

Consulte o guia completo em: **DEPLOY.md**

---

**🌐 Sua plataforma online em minutos!**
