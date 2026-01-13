# 🧪 Guia de Testes - ClínicaSaaS

## Como Testar Todas as Funcionalidades

### 🚀 Iniciar o Projeto

```bash
# Opção 1: Python
cd c:\Users\josea\Downloads\clinicafront
python -m http.server 8000

# Opção 2: Node.js
npx serve .

# Acesse:
http://localhost:8000/navegacao.html
```

---

## 📋 Checklist de Testes por Página

### 1. Login (login.html)

**Testes Básicos:**
- [ ] Digite email e senha, clique em "Entrar"
- [ ] Observe o botão mudar para "Entrando..." com spinner
- [ ] Veja redirecionamento para dashboard após 1.5s
- [ ] Clique no ícone de olho para mostrar/ocultar senha
- [ ] Marque "Lembrar-me" e faça login
- [ ] Clique em "Esqueci minha senha"
- [ ] Teste login com Google
- [ ] Teste login com Microsoft

**Validações:**
- [ ] Deixe campos vazios e tente fazer login
- [ ] Digite email inválido (sem @)
- [ ] Observe mensagens de erro em vermelho

**Resultado Esperado:** Sistema autentica e redireciona para dashboard

---

### 2. Dashboard (index.html)

**Testes Visuais:**
- [ ] Veja 4 cards de métricas no topo
- [ ] Observe gráfico de receita animado
- [ ] Veja lista de "Consultas de Hoje"
- [ ] Observe card de "Próxima Consulta"
- [ ] Veja estatísticas rápidas
- [ ] Observe feed de notificações

**Testes Interativos:**
- [ ] Abra o console (F12) e veja "Dashboard module loaded ✓"
- [ ] Clique no sino de notificações (canto superior direito)
- [ ] Clique em links da sidebar para navegar
- [ ] Redimensione a janela para testar responsividade
- [ ] No mobile, clique no hambúrguer para abrir menu

**Console Tests:**
```javascript
// Simular notificação
notificationManager.simulateNotification('appointment');
notificationManager.simulateNotification('payment');
notificationManager.simulateNotification('reminder');
```

---

### 3. Agenda (agenda.html)

**Testes Básicos:**
- [ ] Veja calendário carregado com eventos
- [ ] Clique nos botões Mês/Semana/Dia
- [ ] Clique em um evento para ver detalhes
- [ ] Clique no botão "Nova Consulta"
- [ ] Preencha o formulário e salve
- [ ] Veja toast de confirmação

**Testes Avançados:**
- [ ] **Drag-and-drop**: Arraste um evento para outro horário
- [ ] **Resize**: Arraste a borda inferior de um evento
- [ ] Clique em um horário vazio no calendário
- [ ] Observe modal abrir com data/hora pré-preenchida
- [ ] Clique em "Filtros" para expandir barra
- [ ] Veja lista lateral "Próximas Consultas"

**Console Tests:**
```javascript
// Criar nova consulta
const calendar = document.querySelector('#calendar').__fc_calendar;
calendar.addEvent({
    title: 'Teste',
    start: new Date(),
    end: new Date(Date.now() + 3600000)
});
```

---

### 4. Pacientes (pacientes.html)

**Testes Básicos:**
- [ ] Veja tabela com 3 pacientes mockados
- [ ] Digite na busca e aguarde 500ms
- [ ] Clique em "Novo Paciente"
- [ ] Preencha formulário (nome e email obrigatórios)
- [ ] Clique em Salvar
- [ ] Veja toast de sucesso

**Testes de Máscara:**
- [ ] Digite CPF: `12345678900` → veja `123.456.789-00`
- [ ] Digite telefone: `11987654321` → veja `(11) 98765-4321`

**Testes Interativos:**
- [ ] Clique em uma linha da tabela
- [ ] Veja painel lateral com detalhes
- [ ] Clique em "Ver Prontuário"
- [ ] Clique em "Exportar Lista"
- [ ] Veja mensagem de exportação

**Console Tests:**
```javascript
// Ver detalhes de paciente
showPatientDetails('1');
showPatientDetails('2');
showPatientDetails('3');

// Exportar
exportPatients('csv');
```

---

### 5. Prontuário (prontuario.html)

**Testes Básicos:**
- [ ] Veja timeline com 2 consultas
- [ ] Observe alertas de alergias em destaque
- [ ] Clique em "Nova Consulta"
- [ ] Preencha campos de anamnese
- [ ] Digite sinais vitais
- [ ] Clique em Salvar

**Testes de Funcionalidades:**
- [ ] Clique em "Imprimir Prontuário"
- [ ] Veja preparação para impressão
- [ ] Clique em "Exportar PDF"
- [ ] Simule upload de arquivo:
  - Clique em área de anexos
  - Selecione uma imagem
  - Veja mensagem de upload

**Console Tests:**
```javascript
// Calcular IMC
const imc = calculateBMI(70, 170);
console.log(imc); // {value: "24.2", classification: "Peso normal"}

// Validar sinais vitais
const warnings = validateVitalSigns({
    systolic: 150,
    diastolic: 95,
    heartRate: 110,
    temperature: 38,
    spo2: 92
});
console.log(warnings);
```

---

### 6. Financeiro (financeiro.html)

**Testes Básicos:**
- [ ] Veja 3 cards: Entradas, Saídas, Saldo
- [ ] Observe gráfico de fluxo de caixa
- [ ] Veja tabela de transações
- [ ] Observe gráfico de split (pizza)
- [ ] Clique em "Nova Transação"
- [ ] Preencha formulário
- [ ] Selecione tipo (Receita/Despesa)
- [ ] Escolha método de pagamento
- [ ] Salve

**Testes de Cálculo:**
- [ ] Digite valor: `25000`
- [ ] Veja máscara: `R$ 250,00`
- [ ] Observe split automático:
  - Clínica: R$ 150,00 (60%)
  - Médico: R$ 100,00 (40%)

**Console Tests:**
```javascript
// Calcular split
const split = calculateSplit(1000, 60);
console.log(split);
// {clinic: 600, doctor: 400, clinicFormatted: "R$ 600,00", ...}

// Gerar nota fiscal
generateInvoice('trans_123');

// Exportar relatório
exportFinancialReport('pdf', 'month');
```

---

### 7. Telemedicina (telemedicina.html)

**Testes Básicos:**
- [ ] Clique em "Iniciar Chamada"
- [ ] Autorize câmera e microfone no navegador
- [ ] Veja seu vídeo no canto inferior direito
- [ ] Observe controles aparecerem

**Testes de Controles:**
- [ ] Clique em Microfone (mute)
- [ ] Veja ícone mudar e cor vermelha
- [ ] Clique novamente para desmutar
- [ ] Clique em Câmera (desligar vídeo)
- [ ] Veja vídeo parar
- [ ] Clique em Compartilhar Tela
- [ ] Autorize compartilhamento
- [ ] Veja tela sendo compartilhada
- [ ] Clique em Encerrar Chamada
- [ ] Veja vídeo parar e controles sumirem

**Console Tests:**
```javascript
// Testar conexão
testConnection();

// Enviar mensagem de chat
sendChatMessage('Olá, paciente!');

// Gravar chamada
recordCall();
```

**⚠️ Importante**: Precisa de HTTPS ou localhost para câmera/microfone funcionar.

---

### 8. Configurações (configuracoes.html)

**Testes por Seção:**

**Perfil:**
- [ ] Clique em "Alterar Foto"
- [ ] Selecione uma imagem (max 5MB)
- [ ] Veja preview atualizar
- [ ] Edite nome, email, telefone
- [ ] Clique em "Salvar Alterações"

**Dados da Clínica:**
- [ ] Preencha CNPJ, endereço, cidade
- [ ] Clique em Salvar
- [ ] Veja toast de confirmação

**Notificações:**
- [ ] Toggle Email (on/off)
- [ ] Toggle SMS
- [ ] Toggle WhatsApp
- [ ] Toggle Push
- [ ] Clique em Salvar Preferências

**Segurança:**
- [ ] Digite senha atual
- [ ] Digite nova senha (min 8 caracteres)
- [ ] Confirme senha
- [ ] Clique em Salvar
- [ ] Veja campos limparem

**Zona de Perigo:**
- [ ] Clique em "Exportar Dados"
- [ ] Veja arquivo JSON baixar
- [ ] Clique em "Excluir Conta"
- [ ] Confirme 2 vezes
- [ ] Digite senha

**Console Tests:**
```javascript
// Limpar cache
clearCache();

// Alterar tema
changeTheme('dark');
changeTheme('light');

// Alterar idioma
changeLanguage('pt-BR');
changeLanguage('en-US');
```

---

## 🔔 Testes do Sistema de Notificações

**Em qualquer página:**

```javascript
// Abrir console (F12)

// Simular notificação de consulta
notificationManager.simulateNotification('appointment');

// Simular notificação de pagamento
notificationManager.simulateNotification('payment');

// Simular lembrete
notificationManager.simulateNotification('reminder');

// Marcar todas como lidas
notificationManager.markAllAsRead();

// Ver todas as notificações
console.log(notificationManager.notifications);

// Ver contador de não lidas
console.log(notificationManager.unreadCount);
```

**Testes Visuais:**
- [ ] Clique no sino (canto superior direito)
- [ ] Veja dropdown abrir
- [ ] Observe contador no badge
- [ ] Clique em uma notificação
- [ ] Veja ela ficar marcada como lida
- [ ] Observe contador diminuir
- [ ] Clique em "Marcar todas como lidas"
- [ ] Veja todas ficarem sem o ponto azul

---

## 🎯 Testes de Integração

### Fluxo Completo: Agendamento → Atendimento → Pagamento

1. **Agenda**
   - [ ] Crie uma consulta para "Maria Santos"
   - [ ] Defina para hoje às 10:00

2. **Prontuário**
   - [ ] Navegue para Prontuário
   - [ ] Clique em "Nova Consulta"
   - [ ] Preencha anamnese e diagnóstico
   - [ ] Salve

3. **Financeiro**
   - [ ] Navegue para Financeiro
   - [ ] Clique em "Nova Transação"
   - [ ] Tipo: Receita
   - [ ] Valor: R$ 250,00
   - [ ] Método: Cartão de Crédito
   - [ ] Salve

4. **Dashboard**
   - [ ] Volte ao Dashboard
   - [ ] Veja métricas atualizadas (em produção)

---

## 📱 Testes de Responsividade

### Desktop (> 1024px)
- [ ] Sidebar fixa e visível
- [ ] Cards em grid de 4 colunas
- [ ] Calendário em visualização completa
- [ ] Todos os elementos visíveis

### Tablet (768px - 1023px)
- [ ] Sidebar estreita
- [ ] Cards em 2 colunas
- [ ] Tabelas adaptadas
- [ ] Calendário ajustado

### Mobile (< 768px)
- [ ] Menu hambúrguer visível
- [ ] Clique no hambúrguer → sidebar desliza
- [ ] Clique no overlay → sidebar fecha
- [ ] Cards em coluna única
- [ ] Botões full-width
- [ ] Tabelas com scroll horizontal

**Como Testar:**
1. Abra DevTools (F12)
2. Clique no ícone de dispositivo móvel
3. Teste em diferentes resoluções
4. Ou simplesmente redimensione a janela

---

## ⌨️ Testes de Atalhos de Teclado

- [ ] Pressione `Ctrl + K` → Foco no campo de busca
- [ ] Pressione `Escape` → Fecha modal aberto
- [ ] Navegue com `Tab` entre campos
- [ ] Pressione `Enter` em formulário → Submete

---

## 🔍 Testes do Console

Abra o Console (F12) em qualquer página e veja:

```
ClínicaSaaS initialized successfully ✓
Charts module loaded ✓
Dashboard module loaded ✓
Notifications module loaded ✓
```

### Comandos Úteis:

```javascript
// Ver todas as funções disponíveis
Object.keys(window).filter(k => k.includes('clinica'));

// Ver utilitários
console.log(clinicaUtils);

// Ver API mock
console.log(clinicaAPI);

// Testar formatação
clinicaUtils.formatCurrency(12500);  // "R$ 12.500,00"
clinicaUtils.formatDate(new Date()); // "07/01/2026"

// Mostrar toast
clinicaUtils.showToast('Teste de notificação', 'success');
clinicaUtils.showToast('Atenção!', 'warning');
clinicaUtils.showToast('Erro encontrado', 'error');
clinicaUtils.showToast('Informação', 'info');

// Simular logout
logout();
```

---

## ✅ Checklist Final

### Todas as Páginas
- [ ] Sidebar navega corretamente
- [ ] Header está presente
- [ ] Busca global funciona
- [ ] Notificações funcionam
- [ ] Logout redireciona para login

### Todos os Módulos JS
- [ ] Carregam sem erros
- [ ] Mensagem de "loaded ✓" no console
- [ ] Funções globais acessíveis
- [ ] API mock responde

### Todas as Funcionalidades
- [ ] Modais abrem e fecham
- [ ] Formulários validam
- [ ] Toasts aparecem
- [ ] Loading states funcionam
- [ ] Máscaras aplicam corretamente

### Design e UX
- [ ] Cores consistentes
- [ ] Ícones carregam (Font Awesome)
- [ ] Animações suaves
- [ ] Hover states visíveis
- [ ] Responsivo em todas as telas

---

## 🐛 Como Reportar Bugs

Se encontrar algum problema:

1. Abra o Console (F12)
2. Procure por erros em vermelho
3. Anote:
   - Página onde ocorreu
   - Ação que estava fazendo
   - Mensagem de erro
   - Screenshot se possível

---

## 🎉 Resultado Esperado

Após completar todos os testes, você deve ter:

✅ Sistema totalmente funcional no frontend  
✅ Todas as interações respondendo  
✅ Notificações em tempo real  
✅ Validações funcionando  
✅ Design responsivo  
✅ Console sem erros  

---

**Pronto para Integração com Backend!** 🚀

Quando o backend estiver disponível, substitua os `clinicaAPI.*` por chamadas reais à sua API REST.

---

**Bons testes!** 🧪✨
