# 🚀 Guia de Deploy na Vercel

## Opção 1: Deploy via Dashboard (Recomendado)

### Passo 1: Criar Repositório Git

```bash
cd c:\Users\josea\Downloads\clinicafront

# Inicializar repositório
git init

# Adicionar todos os arquivos
git add .

# Fazer primeiro commit
git commit -m "Initial commit - ClínicaSaaS Frontend"
```

### Passo 2: Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Nome do repositório: `clinicasaas-frontend`
3. Deixe como **privado** (se preferir)
4. **NÃO** inicialize com README
5. Clique em "Create repository"

### Passo 3: Enviar Código para GitHub

```bash
# Adicionar remote (substitua SEU-USUARIO pelo seu username do GitHub)
git remote add origin https://github.com/SEU-USUARIO/clinicasaas-frontend.git

# Enviar código
git branch -M main
git push -u origin main
```

### Passo 4: Deploy na Vercel

1. **Acesse**: https://vercel.com
2. **Faça login** com GitHub
3. Clique em **"Add New Project"**
4. Selecione o repositório **"clinicasaas-frontend"**
5. Configure:
   - **Framework Preset**: Other
   - **Root Directory**: `./` (deixe em branco)
   - **Build Command**: (deixe em branco)
   - **Output Directory**: `./` (deixe em branco)
6. Clique em **"Deploy"**

### Passo 5: Pronto! 🎉

Sua aplicação estará disponível em:
```
https://clinicasaas-frontend.vercel.app
```

---

## Opção 2: Deploy via CLI

### Passo 1: Instalar Vercel CLI

```bash
# Com npm
npm install -g vercel

# Ou com yarn
yarn global add vercel
```

### Passo 2: Login na Vercel

```bash
vercel login
```

Você será redirecionado para o navegador para fazer login.

### Passo 3: Deploy

```bash
cd c:\Users\josea\Downloads\clinicafront

# Deploy de teste
vercel

# Deploy de produção
vercel --prod
```

Siga as instruções no terminal:
- **Set up and deploy?** → Yes
- **Which scope?** → Selecione sua conta
- **Link to existing project?** → No
- **What's your project's name?** → clinicasaas-frontend
- **In which directory is your code located?** → ./ (Enter)

### Passo 4: Deploy Futuro

```bash
# Para novos deploys (após alterações)
vercel --prod
```

---

## Opção 3: Deploy Rápido (Drag and Drop)

### Passo 1: Preparar Arquivos

1. Comprima a pasta `clinicafront` em um arquivo .zip
2. **OU** mantenha a pasta como está

### Passo 2: Deploy Manual

1. Acesse: https://vercel.com/new
2. Arraste a pasta **clinicafront** para a área de upload
3. Aguarde o processamento
4. Clique em **"Deploy"**

⚠️ **Nota**: Esta opção não cria um repositório Git, dificultando atualizações futuras.

---

## Configuração Avançada

### Variáveis de Ambiente (Se necessário)

1. No Dashboard da Vercel, vá em **Settings** → **Environment Variables**
2. Adicione as variáveis:

```
API_URL=https://api.clinicasaas.com
GOOGLE_CLIENT_ID=seu-google-client-id
MICROSOFT_CLIENT_ID=seu-microsoft-client-id
DAILY_API_KEY=seu-daily-api-key
```

### Custom Domain

1. Vá em **Settings** → **Domains**
2. Clique em **"Add"**
3. Digite seu domínio: `clinicasaas.com.br`
4. Configure os DNS conforme instruções

### Configurações do vercel.json

O arquivo `vercel.json` já está configurado com:

- ✅ Roteamento para página inicial (navegacao.html)
- ✅ Headers de segurança
- ✅ Build estático otimizado
- ✅ Suporte a todos os arquivos (HTML, CSS, JS, assets)

---

## Estrutura de Deploy

```
Vercel detectará automaticamente:

clinicafront/
├── index.html              → /index
├── login.html              → /login
├── agenda.html             → /agenda
├── pacientes.html          → /pacientes
├── prontuario.html         → /prontuario
├── financeiro.html         → /financeiro
├── telemedicina.html       → /telemedicina
├── configuracoes.html      → /configuracoes
├── navegacao.html          → / (página inicial)
├── css/                    → /css/*
├── js/                     → /js/*
├── assets/                 → /assets/*
└── *.md                    → Documentação (não afeta deploy)
```

---

## URLs Após Deploy

### Produção
```
https://clinicasaas-frontend.vercel.app
https://clinicasaas-frontend-seu-usuario.vercel.app
```

### Páginas Disponíveis
```
https://seu-dominio.vercel.app/                    (navegacao.html)
https://seu-dominio.vercel.app/login
https://seu-dominio.vercel.app/index               (dashboard)
https://seu-dominio.vercel.app/agenda
https://seu-dominio.vercel.app/pacientes
https://seu-dominio.vercel.app/prontuario
https://seu-dominio.vercel.app/financeiro
https://seu-dominio.vercel.app/telemedicina
https://seu-dominio.vercel.app/configuracoes
```

---

## Atualizações Futuras

### Via Git (Recomendado)

```bash
# Fazer alterações no código
# Depois:

git add .
git commit -m "Descrição das alterações"
git push

# Deploy automático acontecerá!
```

A Vercel detecta automaticamente pushes no GitHub e faz deploy automático.

### Via CLI

```bash
vercel --prod
```

---

## Monitoramento

### Analytics

1. Vá em **Analytics** no dashboard
2. Veja:
   - Visitantes únicos
   - Page views
   - Top pages
   - Dispositivos
   - Localização

### Logs

1. Vá em **Deployments** → Clique no deploy
2. Veja **"Function Logs"** (se houver serverless functions)
3. Veja **"Build Logs"** para debug

---

## Performance

### Otimizações Automáticas da Vercel

- ✅ **CDN Global**: Conteúdo servido do edge mais próximo
- ✅ **Compressão Gzip/Brotli**: Arquivos comprimidos automaticamente
- ✅ **HTTP/2**: Protocolo moderno habilitado
- ✅ **SSL/HTTPS**: Certificado gratuito e automático
- ✅ **Cache Inteligente**: Assets cacheados no edge

### Lighthouse Score Esperado

- **Performance**: 95+ ⚡
- **Accessibility**: 90+ ♿
- **Best Practices**: 95+ ✅
- **SEO**: 90+ 🔍

---

## Troubleshooting

### Deploy Falhou

**Erro comum**: "Build failed"

**Solução**:
1. Verifique o arquivo `vercel.json`
2. Certifique-se que não há erros de sintaxe
3. Veja os logs de build na Vercel

### Página 404

**Erro**: Algumas páginas retornam 404

**Solução**:
1. Verifique se os arquivos `.html` estão na raiz
2. Certifique-se que os nomes estão corretos
3. Limpe o cache: **Settings** → **General** → **Clear Cache**

### CSS/JS Não Carrega

**Erro**: Estilos ou scripts não funcionam

**Solução**:
1. Verifique os caminhos nos arquivos HTML
2. Use caminhos relativos: `./css/styles.css` ou `/css/styles.css`
3. Certifique-se que as pastas `css/` e `js/` estão no repositório

### CDN Links (TailwindCSS, Chart.js)

**Erro**: CDN bloqueado ou lento

**Solução**:
1. CDNs estão funcionando (já configurados)
2. Se preferir local, baixe as bibliotecas
3. Adicione à pasta `assets/libs/`

---

## Segurança

### Headers Configurados

```json
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
```

### HTTPS Obrigatório

- Vercel força HTTPS automaticamente
- Certificado SSL gratuito
- Renovação automática

### Proteção DDOS

- Vercel tem proteção embutida
- Rate limiting automático

---

## Custos

### Plano Hobby (Gratuito)

- ✅ Deploy ilimitado
- ✅ 100 GB bandwidth/mês
- ✅ HTTPS incluído
- ✅ Custom domains
- ⚠️ Watermark "Powered by Vercel"

### Plano Pro ($20/mês)

- ✅ Sem watermark
- ✅ Password protection
- ✅ Analytics avançado
- ✅ Mais bandwidth

**Recomendação**: Comece com o plano gratuito!

---

## Checklist Pré-Deploy

- [ ] Código testado localmente
- [ ] Arquivos `.gitignore` e `vercel.json` criados
- [ ] Links CDN funcionando (Tailwind, Chart.js, Font Awesome)
- [ ] Caminhos relativos corrigidos
- [ ] Documentação revisada
- [ ] Imagens/assets incluídos (se houver)

---

## Checklist Pós-Deploy

- [ ] Testar todas as páginas
- [ ] Verificar console do navegador (F12) por erros
- [ ] Testar responsividade (mobile, tablet, desktop)
- [ ] Verificar performance (Lighthouse)
- [ ] Configurar domínio customizado (opcional)
- [ ] Adicionar ao Google Search Console (opcional)
- [ ] Configurar analytics (opcional)

---

## Links Úteis

- **Dashboard Vercel**: https://vercel.com/dashboard
- **Documentação**: https://vercel.com/docs
- **Status**: https://vercel-status.com
- **Suporte**: https://vercel.com/support

---

## Comandos Úteis

```bash
# Verificar versão do Vercel CLI
vercel --version

# Login
vercel login

# Logout
vercel logout

# Listar projetos
vercel list

# Ver logs
vercel logs

# Remover projeto
vercel remove clinicasaas-frontend

# Deploy específico
vercel --prod --name clinicasaas

# Deploy com debug
vercel --debug
```

---

## Exemplo Completo (Passo a Passo)

```bash
# 1. Ir para a pasta
cd c:\Users\josea\Downloads\clinicafront

# 2. Inicializar Git
git init
git add .
git commit -m "Initial commit"

# 3. Criar repo no GitHub
# (Faça pelo navegador: github.com/new)

# 4. Adicionar remote
git remote add origin https://github.com/SEU-USUARIO/clinicasaas-frontend.git
git push -u origin main

# 5. Deploy na Vercel
# (Faça pelo navegador: vercel.com/new)

# OU via CLI:
npm install -g vercel
vercel login
vercel --prod
```

---

## Resultado Final

Após seguir este guia, você terá:

✅ Aplicação hospedada na Vercel  
✅ URL pública funcionando  
✅ Deploy automático a cada push  
✅ HTTPS habilitado  
✅ CDN global  
✅ Analytics básico  
✅ Domínio customizado (opcional)  

---

**🎉 Sua plataforma estará online e acessível globalmente!**

**URL de Exemplo**: https://clinicasaas-frontend.vercel.app

---

## Suporte

Se tiver problemas:

1. **Documentação**: Consulte este guia
2. **Console da Vercel**: Veja logs de build/deploy
3. **Discord Vercel**: https://vercel.com/discord
4. **GitHub Issues**: Crie uma issue no repositório

---

**Desenvolvido com ❤️ - Pronto para o mundo!** 🌎🚀
