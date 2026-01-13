# 🚀 Guia de Uso - ClínicaSaaS

## 📖 Introdução

Este é um front-end completo para uma plataforma SaaS de gestão de clínicas médicas, desenvolvido com HTML, JavaScript vanilla e TailwindCSS.

## 🎯 Páginas Implementadas

### 1. **Login** (`login.html`)
- Design clean e moderno
- Autenticação com email/senha
- Opções de login social (Google, Microsoft)
- Toggle de visibilidade de senha
- Redirecionamento automático após login

### 2. **Dashboard** (`index.html`)
- **Cards de Métricas**: Faturamento, consultas do dia, novos pacientes, taxa de ocupação
- **Gráfico de Receitas**: Visualização mensal com Chart.js
- **Agenda do Dia**: Lista das próximas consultas com status
- **Próxima Consulta**: Card destacado com informações do paciente
- **Estatísticas Rápidas**: Taxa de confirmação, retorno, faltas e tempo médio
- **Notificações**: Feed de atividades recentes

### 3. **Agenda** (`agenda.html`)
- **Calendário Interativo**: FullCalendar com visualização semanal/mensal
- **Drag-and-Drop**: Arrastar consultas para reagendar
- **Filtros Avançados**: Por profissional, status e tipo de consulta
- **Modal de Agendamento**: Formulário completo para novas consultas
- **Resumo do Dia**: Consultas confirmadas, pendentes e concluídas
- **WhatsApp Integration**: Checkbox para envio automático de confirmação

### 4. **Pacientes** (`pacientes.html`)
- **Lista de Pacientes**: Tabela com busca e paginação
- **Busca em Tempo Real**: Por nome, CPF ou telefone
- **Cadastro de Paciente**: Modal com formulário completo
  - Dados pessoais
  - Informações de contato
  - Dados médicos (tipo sanguíneo, alergias, emergência)
- **Painel de Detalhes**: Visualização rápida ao clicar no paciente
- **Estatísticas**: Total de pacientes, novos no mês, inativos
- **Ações Rápidas**: Ver prontuário, agendar consulta, editar dados

### 5. **Prontuário Eletrônico** (`prontuario.html`)
- **Histórico Completo**: Timeline de consultas
- **Informações do Paciente**: Sidebar com dados essenciais
- **Registro de Consulta**:
  - Queixa principal
  - Anamnese detalhada
  - Exame físico (PA, FC, Temp, SpO2)
  - Hipótese diagnóstica (com CID)
  - Conduta e prescrição
- **Anexos**: Upload de exames (PDF, imagens)
- **Alertas de Segurança**: Alergias e restrições em destaque
- **Exportação**: Imprimir ou exportar em PDF

### 6. **Financeiro** (`financeiro.html`)
- **Cards de Resumo**: Receitas, despesas, saldo e valores a receber
- **Gráfico de Fluxo de Caixa**: Entradas vs Saídas semanais
- **Transações Recentes**: Lista detalhada com status
- **Split de Pagamentos**: Distribuição entre clínica e médicos (60/40)
- **Métodos de Pagamento**: Breakdown por tipo (Crédito, Débito, PIX, Dinheiro)
- **Ações Rápidas**: Gerar nota fiscal, exportar relatório, análise avançada
- **Modal de Transação**: Registro de receitas e despesas

### 7. **Telemedicina** (`telemedicina.html`)
- **Área de Vídeo**: Preview da câmera com picture-in-picture
- **Controles de Chamada**: Mute, câmera, compartilhar tela, encerrar
- **Consultas Agendadas**: Lista de videochamadas do dia
- **Informações do Paciente**: Dados essenciais durante a chamada
- **Histórico de Chamadas**: Registro de consultas online anteriores
- **Estatísticas**: Total de consultas, tempo médio, taxa de conclusão
- **Configurações**: Testar câmera, microfone e áudio

### 8. **Configurações** (`configuracoes.html`)
- **Perfil**: Edição de dados pessoais e foto
- **Dados da Clínica**: CNPJ, endereço, informações gerais
- **Notificações**: Toggle para lembretes, WhatsApp, emails
- **Segurança**: Alterar senha, 2FA, sessões ativas
- **Assinatura**: Visualização do plano e upgrade
- **Zona de Perigo**: Exportar dados, desativar ou excluir conta

## 🎨 Design System

### Paleta de Cores
```css
Azul Principal: #3B82F6 (blue-600)
Verde Sucesso: #10B981 (green-600)
Vermelho Erro: #EF4444 (red-600)
Amarelo Aviso: #F59E0B (yellow-600)
Roxo Destaque: #8B5CF6 (purple-600)
Cinza Texto: #6B7280 (gray-500)
Fundo: #F9FAFB (gray-50)
```

### Tipografia
- **Fonte**: System fonts (Inter, SF Pro, Segoe UI)
- **Tamanhos**: xs (0.75rem), sm (0.875rem), base (1rem), lg (1.125rem), xl (1.25rem), 2xl (1.5rem)

### Componentes
- **Botões**: Primary (blue), Success (green), Danger (red), Ghost
- **Cards**: White background, subtle border, rounded corners
- **Modais**: Overlay com backdrop blur
- **Tabelas**: Hover states, zebra stripes opcional
- **Forms**: Focus states com ring blue

## 🔧 Funcionalidades JavaScript

### `js/app.js` - Core
- **Utilities**: Formatação de moeda, datas, toasts
- **Sidebar Toggle**: Mobile responsive
- **Keyboard Shortcuts**: Ctrl+K para busca, ESC para fechar modais
- **Form Validation**: Helper para validação
- **API Mock**: Funções simuladas para teste

### `js/charts.js` - Gráficos
- **Revenue Chart**: Linha temporal de receitas vs despesas
- **Split Chart**: Donut de distribuição
- **Cash Flow Chart**: Barras de fluxo semanal

### `js/agenda.js` - Calendário
- **FullCalendar Integration**: Configuração completa
- **Drag-and-Drop**: Movimentação de eventos
- **Event Handlers**: Click, resize, drop
- **WhatsApp Reminders**: Função de envio

### `js/pacientes.js` - Gestão de Pacientes
- **Search**: Busca debounced
- **Patient Details**: Exibição dinâmica
- **Input Masks**: CPF e telefone formatados
- **CRUD Operations**: Create, Read, Update, Delete

### `js/financeiro.js` - Financeiro
- **Transaction Management**: CRUD de transações
- **Split Calculation**: Cálculo automático de divisão
- **Invoice Generation**: Geração de notas fiscais
- **Reports Export**: PDF e Excel

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: ≥ 1024px

### Mobile Adaptations
- Sidebar colapsável com overlay
- Stack vertical de cards
- Tabelas com scroll horizontal
- Botões fluídos
- Navegação bottom sheet (opcional)

## 🔒 Segurança e LGPD

### Implementações
- **Criptografia**: Dados sensíveis devem ser criptografados no backend
- **Autenticação**: JWT tokens (a ser implementado)
- **Sessões**: Timeout automático após inatividade
- **Logs de Auditoria**: Registro de todas as ações
- **Consentimento**: Modal de aceite de termos
- **Anonimização**: Opção de exportar dados sem identificação

### Boas Práticas
- Nunca expor dados sensíveis no frontend
- Validar inputs no cliente E servidor
- Usar HTTPS obrigatoriamente
- Implementar rate limiting
- Backup automático diário

## 🚀 Como Executar

### Opção 1: Servidor Local Python
```bash
cd clinicafront
python -m http.server 8000
```
Acesse: http://localhost:8000

### Opção 2: Live Server (Node.js)
```bash
npx serve .
```
ou
```bash
npm install -g live-server
live-server
```

### Opção 3: VS Code Live Server
1. Instale a extensão "Live Server"
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

## 🔗 Integrações Futuras

### Backend
```javascript
// Exemplo de integração com API real
const api = {
    baseURL: 'https://api.clinicasaas.com/v1',
    
    async get(endpoint) {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        });
        return response.json();
    }
};
```

### WhatsApp Business API
```javascript
async function sendWhatsAppConfirmation(phone, appointmentData) {
    const message = `Olá! Confirmação de consulta:
    Data: ${appointmentData.date}
    Horário: ${appointmentData.time}
    Médico: ${appointmentData.doctor}`;
    
    await api.post('/whatsapp/send', {
        to: phone,
        message: message
    });
}
```

### Telemedicina (Daily.co)
```javascript
async function createVideoRoom(appointmentId) {
    const room = await DailyIframe.createFrame({
        showLeaveButton: true,
        iframeStyle: {
            position: 'fixed',
            width: '100%',
            height: '100%'
        }
    });
    
    await room.join({ url: `https://clinica.daily.co/${appointmentId}` });
}
```

## 📊 Métricas e Analytics

### Sugestões de Implementação
```javascript
// Google Analytics
gtag('event', 'appointment_created', {
    'event_category': 'engagement',
    'event_label': 'New Appointment'
});

// Mixpanel
mixpanel.track('Patient Registered', {
    'specialty': 'Cardiology',
    'source': 'Website'
});
```

## 🐛 Troubleshooting

### Gráficos não aparecem
- Verifique se Chart.js está carregado
- Confira o console para erros
- Certifique-se de que os IDs dos canvas estão corretos

### Calendário não funciona
- FullCalendar precisa ser carregado antes de `agenda.js`
- Verifique a licença do FullCalendar

### Sidebar não abre no mobile
- Verifique se `app.js` está carregado
- Confirme que o overlay está sendo criado

## 📚 Documentação Adicional

### Estrutura de Dados

#### Appointment
```javascript
{
    id: "uuid",
    patientId: "uuid",
    doctorId: "uuid",
    date: "2026-01-07",
    startTime: "09:00",
    endTime: "09:30",
    status: "confirmed" | "pending" | "completed" | "cancelled",
    type: "first_visit" | "return" | "telemedicine",
    notes: "string"
}
```

#### Patient
```javascript
{
    id: "uuid",
    name: "string",
    cpf: "string",
    birthDate: "date",
    gender: "M" | "F" | "Other",
    phone: "string",
    email: "string",
    bloodType: "A+" | "A-" | "B+" | ...,
    allergies: "string",
    emergencyContact: "string"
}
```

#### Transaction
```javascript
{
    id: "uuid",
    date: "date",
    amount: "decimal",
    type: "receita" | "despesa",
    category: "consulta" | "exame" | "aluguel" | ...,
    paymentMethod: "cash" | "credit" | "debit" | "pix",
    status: "paid" | "pending" | "cancelled",
    description: "string"
}
```

## 🎓 Próximos Passos

1. **Backend**: Implementar API REST com Node.js/Express ou Next.js
2. **Banco de Dados**: PostgreSQL com Prisma ORM
3. **Autenticação**: NextAuth.js ou JWT custom
4. **Deploy**: Vercel, Netlify ou AWS
5. **CI/CD**: GitHub Actions para testes e deploy
6. **Testes**: Jest para unit tests, Cypress para E2E
7. **PWA**: Service Workers para funcionamento offline

## 📞 Suporte

Para dúvidas ou sugestões, consulte a documentação técnica completa no `README.md` principal.

---

**Desenvolvido com ❤️ para gestão médica eficiente**
