# 🏥 ClinicaSaaS - Plataforma de Gestão de Clínicas Médicas

## 📋 Stack Tecnológica

### Frontend
- **HTML5** - Estrutura semântica
- **TailwindCSS** - Framework CSS utilitário
- **JavaScript (Vanilla)** - Interatividade
- **Chart.js** - Gráficos e visualizações
- **FullCalendar** - Calendário interativo
- **Font Awesome** - Ícones

### Backend (Sugestão para implementação futura)
- **Next.js 14** - Framework React com SSR
- **TypeScript** - Tipagem estática
- **Prisma** - ORM
- **PostgreSQL** - Banco de dados relacional
- **Redis** - Cache e sessões
- **Node.js** - Runtime

### Infraestrutura (Sugestão)
- **Vercel** - Deploy e hosting
- **AWS S3** - Storage de arquivos
- **Stripe** - Processamento de pagamentos
- **Twilio/WhatsApp Business API** - Notificações
- **Daily.co ou Agora.io** - Telemedicina

---

## 🗄️ Modelagem do Banco de Dados

### Entidades Principais

#### **Users** (Usuários)
```sql
- id (UUID, PK)
- name (VARCHAR)
- email (VARCHAR, UNIQUE)
- password_hash (VARCHAR)
- role (ENUM: admin, doctor, receptionist, patient)
- avatar_url (VARCHAR)
- phone (VARCHAR)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### **Clinics** (Clínicas)
```sql
- id (UUID, PK)
- name (VARCHAR)
- cnpj (VARCHAR, UNIQUE)
- address (TEXT)
- phone (VARCHAR)
- logo_url (VARCHAR)
- subscription_tier (ENUM: basic, pro, enterprise)
- created_at (TIMESTAMP)
```

#### **Doctors** (Médicos)
```sql
- id (UUID, PK)
- user_id (UUID, FK -> Users)
- clinic_id (UUID, FK -> Clinics)
- crm (VARCHAR)
- specialty (VARCHAR)
- commission_percentage (DECIMAL)
- is_active (BOOLEAN)
```

#### **Patients** (Pacientes)
```sql
- id (UUID, PK)
- user_id (UUID, FK -> Users)
- clinic_id (UUID, FK -> Clinics)
- cpf (VARCHAR)
- birth_date (DATE)
- blood_type (VARCHAR)
- allergies (TEXT)
- emergency_contact (VARCHAR)
- created_at (TIMESTAMP)
```

#### **Appointments** (Agendamentos)
```sql
- id (UUID, PK)
- patient_id (UUID, FK -> Patients)
- doctor_id (UUID, FK -> Doctors)
- clinic_id (UUID, FK -> Clinics)
- date (DATE)
- start_time (TIME)
- end_time (TIME)
- status (ENUM: scheduled, confirmed, completed, cancelled)
- type (ENUM: first_visit, return, telemedicine)
- notes (TEXT)
- confirmation_sent_at (TIMESTAMP)
- created_at (TIMESTAMP)
```

#### **MedicalRecords** (Prontuários)
```sql
- id (UUID, PK)
- patient_id (UUID, FK -> Patients)
- appointment_id (UUID, FK -> Appointments)
- doctor_id (UUID, FK -> Doctors)
- anamnesis (TEXT)
- diagnosis (TEXT)
- prescription (TEXT)
- observations (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### **Attachments** (Anexos de Exames)
```sql
- id (UUID, PK)
- medical_record_id (UUID, FK -> MedicalRecords)
- file_name (VARCHAR)
- file_url (VARCHAR)
- file_type (VARCHAR)
- uploaded_at (TIMESTAMP)
```

#### **Transactions** (Transações Financeiras)
```sql
- id (UUID, PK)
- appointment_id (UUID, FK -> Appointments)
- clinic_id (UUID, FK -> Clinics)
- amount (DECIMAL)
- clinic_split (DECIMAL)
- doctor_split (DECIMAL)
- payment_method (ENUM: cash, credit, debit, pix)
- status (ENUM: pending, paid, cancelled)
- invoice_url (VARCHAR)
- paid_at (TIMESTAMP)
- created_at (TIMESTAMP)
```

#### **Notifications** (Notificações)
```sql
- id (UUID, PK)
- user_id (UUID, FK -> Users)
- type (ENUM: appointment_reminder, payment_due, message)
- title (VARCHAR)
- message (TEXT)
- read (BOOLEAN)
- sent_via (ENUM: whatsapp, email, sms, in_app)
- sent_at (TIMESTAMP)
```

---

## 🛣️ Rotas da API (REST)

### **Autenticação**
```
POST   /api/auth/register          - Registrar novo usuário
POST   /api/auth/login             - Login
POST   /api/auth/logout            - Logout
POST   /api/auth/refresh           - Refresh token
POST   /api/auth/forgot-password   - Recuperar senha
```

### **Usuários**
```
GET    /api/users                  - Listar usuários
GET    /api/users/:id              - Buscar usuário
PUT    /api/users/:id              - Atualizar usuário
DELETE /api/users/:id              - Deletar usuário
```

### **Clínicas**
```
GET    /api/clinics                - Listar clínicas
POST   /api/clinics                - Criar clínica
GET    /api/clinics/:id            - Buscar clínica
PUT    /api/clinics/:id            - Atualizar clínica
DELETE /api/clinics/:id            - Deletar clínica
```

### **Médicos**
```
GET    /api/doctors                - Listar médicos
POST   /api/doctors                - Criar médico
GET    /api/doctors/:id            - Buscar médico
PUT    /api/doctors/:id            - Atualizar médico
GET    /api/doctors/:id/schedule   - Obter agenda do médico
```

### **Pacientes**
```
GET    /api/patients               - Listar pacientes
POST   /api/patients               - Criar paciente
GET    /api/patients/:id           - Buscar paciente
PUT    /api/patients/:id           - Atualizar paciente
GET    /api/patients/:id/history   - Histórico completo do paciente
```

### **Agendamentos**
```
GET    /api/appointments           - Listar agendamentos (com filtros)
POST   /api/appointments           - Criar agendamento
GET    /api/appointments/:id       - Buscar agendamento
PUT    /api/appointments/:id       - Atualizar agendamento (drag-drop)
DELETE /api/appointments/:id       - Cancelar agendamento
POST   /api/appointments/:id/confirm - Confirmar agendamento
POST   /api/appointments/:id/send-reminder - Enviar lembrete WhatsApp
```

### **Prontuários**
```
GET    /api/medical-records/:patientId        - Listar prontuários do paciente
POST   /api/medical-records                   - Criar prontuário
GET    /api/medical-records/:id               - Buscar prontuário
PUT    /api/medical-records/:id               - Atualizar prontuário
POST   /api/medical-records/:id/attachments   - Upload de exames
GET    /api/medical-records/:id/attachments   - Listar anexos
```

### **Financeiro**
```
GET    /api/transactions           - Listar transações
POST   /api/transactions           - Criar transação
GET    /api/transactions/:id       - Buscar transação
PUT    /api/transactions/:id       - Atualizar transação
GET    /api/reports/cashflow       - Relatório de fluxo de caixa
GET    /api/reports/revenue        - Relatório de faturamento
POST   /api/invoices/generate      - Gerar nota fiscal
```

### **Telemedicina**
```
POST   /api/telemedicine/create-room    - Criar sala de videochamada
GET    /api/telemedicine/:appointmentId - Obter link da consulta
POST   /api/telemedicine/end-call       - Finalizar chamada
```

### **Notificações**
```
GET    /api/notifications          - Listar notificações do usuário
PUT    /api/notifications/:id/read - Marcar como lida
POST   /api/notifications/send     - Enviar notificação
```

---

## 📁 Estrutura de Arquivos

```
clinicafront/
├── index.html              # Dashboard principal
├── agenda.html             # Página de agenda
├── pacientes.html          # Gestão de pacientes
├── financeiro.html         # Módulo financeiro
├── prontuario.html         # Prontuário eletrônico
├── telemedicina.html       # Videochamadas
├── configuracoes.html      # Configurações
├── login.html              # Página de login
├── css/
│   └── styles.css          # Estilos personalizados
├── js/
│   ├── app.js              # JavaScript principal
│   ├── agenda.js           # Lógica da agenda
│   ├── pacientes.js        # Lógica de pacientes
│   ├── financeiro.js       # Lógica financeira
│   └── charts.js           # Gráficos
└── assets/
    └── images/             # Imagens e logos
```

---

## 🎨 Características de UX/UI

- **Design Clean**: Inspirado em Apple/Stripe
- **Paleta de cores**: Tons de azul (#3B82F6), cinza (#6B7280) e branco
- **Tipografia**: Inter ou System Fonts
- **Espaçamento**: Generoso e respiro visual
- **Responsividade**: Mobile-first
- **Acessibilidade**: WCAG 2.1 nível AA
- **Micro-interações**: Feedback visual em todas as ações

---

## 🔒 Segurança e Compliance

- **LGPD**: Criptografia de dados sensíveis
- **HTTPS**: Comunicação segura
- **JWT**: Autenticação por tokens
- **Rate Limiting**: Proteção contra ataques
- **Audit Log**: Registro de todas as ações
- **Backup**: Diário e automático

---

## 🚀 Como Executar

1. Abra o arquivo `index.html` no navegador
2. Para desenvolvimento local com live reload:
   ```bash
   npx serve .
   ```
   ou
   ```bash
   python -m http.server 8000
   ```

---

## 📝 Licença

Proprietary - Todos os direitos reservados
