# 🔌 Exemplos de Integração Backend

Este arquivo contém exemplos práticos de como integrar o front-end com um backend real.

## 📡 Configuração da API

### Arquivo de Configuração
```javascript
// config/api.js
const API_CONFIG = {
    baseURL: process.env.API_BASE_URL || 'http://localhost:3000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
};

class APIClient {
    constructor(config) {
        this.baseURL = config.baseURL;
        this.timeout = config.timeout;
        this.headers = config.headers;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            ...options,
            headers: {
                ...this.headers,
                ...options.headers,
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            signal: AbortSignal.timeout(this.timeout)
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    get(endpoint, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        return this.request(url, { method: 'GET' });
    }

    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    delete(endpoint) {
        return this.request(endpoint, {
            method: 'DELETE'
        });
    }
}

export const api = new APIClient(API_CONFIG);
```

## 🔐 Autenticação

### Login
```javascript
// services/auth.js
async function login(email, password) {
    try {
        const response = await api.post('/auth/login', {
            email,
            password
        });

        // Armazenar token
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Redirecionar
        window.location.href = '/index.html';

        return response;
    } catch (error) {
        clinicaUtils.showToast('Email ou senha incorretos', 'error');
        throw error;
    }
}

// Refresh Token
async function refreshToken() {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (!refreshToken) {
        throw new Error('No refresh token available');
    }

    const response = await api.post('/auth/refresh', {
        refreshToken
    });

    localStorage.setItem('token', response.token);
    return response.token;
}

// Logout
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('refreshToken');
    window.location.href = '/login.html';
}

// Verificar autenticação
function checkAuth() {
    const token = localStorage.getItem('token');
    
    if (!token && !window.location.pathname.includes('login.html')) {
        window.location.href = '/login.html';
    }
}

// Executar ao carregar a página
checkAuth();
```

## 👥 Pacientes

### Listar Pacientes
```javascript
async function getPatients(filters = {}) {
    try {
        const patients = await api.get('/patients', filters);
        return patients;
    } catch (error) {
        console.error('Error fetching patients:', error);
        return [];
    }
}

// Exemplo de uso com filtros
const activePatients = await getPatients({
    status: 'active',
    page: 1,
    limit: 20,
    sortBy: 'name',
    order: 'asc'
});
```

### Criar Paciente
```javascript
async function createPatient(patientData) {
    try {
        const newPatient = await api.post('/patients', {
            name: patientData.name,
            cpf: patientData.cpf,
            birthDate: patientData.birthDate,
            gender: patientData.gender,
            phone: patientData.phone,
            email: patientData.email,
            bloodType: patientData.bloodType,
            allergies: patientData.allergies,
            emergencyContact: patientData.emergencyContact
        });

        clinicaUtils.showToast('Paciente cadastrado com sucesso!', 'success');
        return newPatient;
    } catch (error) {
        clinicaUtils.showToast('Erro ao cadastrar paciente', 'error');
        throw error;
    }
}
```

### Buscar Paciente
```javascript
async function searchPatients(query) {
    try {
        const results = await api.get('/patients/search', {
            q: query,
            fields: ['name', 'cpf', 'phone']
        });

        return results;
    } catch (error) {
        console.error('Search error:', error);
        return [];
    }
}
```

## 📅 Agendamentos

### Listar Agendamentos
```javascript
async function getAppointments(startDate, endDate) {
    try {
        const appointments = await api.get('/appointments', {
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString()
        });

        // Formatar para FullCalendar
        return appointments.map(apt => ({
            id: apt.id,
            title: `${apt.patient.name} - ${apt.type}`,
            start: new Date(apt.startTime),
            end: new Date(apt.endTime),
            backgroundColor: getStatusColor(apt.status),
            extendedProps: {
                patientId: apt.patientId,
                doctorId: apt.doctorId,
                status: apt.status,
                type: apt.type
            }
        }));
    } catch (error) {
        console.error('Error loading appointments:', error);
        return [];
    }
}

function getStatusColor(status) {
    const colors = {
        confirmed: '#10b981',
        pending: '#f59e0b',
        completed: '#3b82f6',
        cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
}
```

### Criar Agendamento
```javascript
async function createAppointment(appointmentData) {
    try {
        const appointment = await api.post('/appointments', {
            patientId: appointmentData.patientId,
            doctorId: appointmentData.doctorId,
            date: appointmentData.date,
            startTime: appointmentData.startTime,
            endTime: appointmentData.endTime,
            type: appointmentData.type,
            notes: appointmentData.notes
        });

        // Enviar confirmação via WhatsApp se solicitado
        if (appointmentData.sendWhatsApp) {
            await sendWhatsAppConfirmation(appointment.id);
        }

        clinicaUtils.showToast('Consulta agendada com sucesso!', 'success');
        return appointment;
    } catch (error) {
        clinicaUtils.showToast('Erro ao agendar consulta', 'error');
        throw error;
    }
}
```

### Atualizar Agendamento (Drag-and-Drop)
```javascript
async function updateAppointmentTime(appointmentId, newStart, newEnd) {
    try {
        await api.put(`/appointments/${appointmentId}`, {
            startTime: newStart.toISOString(),
            endTime: newEnd.toISOString()
        });

        clinicaUtils.showToast('Horário atualizado!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao atualizar horário', 'error');
        throw error;
    }
}
```

## 📋 Prontuário

### Criar Registro Médico
```javascript
async function createMedicalRecord(recordData) {
    try {
        const record = await api.post('/medical-records', {
            patientId: recordData.patientId,
            appointmentId: recordData.appointmentId,
            date: recordData.date,
            chiefComplaint: recordData.chiefComplaint,
            anamnesis: recordData.anamnesis,
            physicalExam: {
                bloodPressure: recordData.bloodPressure,
                heartRate: recordData.heartRate,
                temperature: recordData.temperature,
                oxygenSaturation: recordData.oxygenSaturation,
                notes: recordData.physicalExamNotes
            },
            diagnosis: recordData.diagnosis,
            prescription: recordData.prescription,
            observations: recordData.observations
        });

        clinicaUtils.showToast('Prontuário salvo com sucesso!', 'success');
        return record;
    } catch (error) {
        clinicaUtils.showToast('Erro ao salvar prontuário', 'error');
        throw error;
    }
}
```

### Upload de Anexos
```javascript
async function uploadMedicalAttachment(recordId, file) {
    try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('recordId', recordId);

        const response = await fetch(`${API_CONFIG.baseURL}/medical-records/${recordId}/attachments`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: formData
        });

        if (!response.ok) {
            throw new Error('Upload failed');
        }

        const result = await response.json();
        clinicaUtils.showToast('Arquivo anexado com sucesso!', 'success');
        return result;
    } catch (error) {
        clinicaUtils.showToast('Erro ao fazer upload', 'error');
        throw error;
    }
}
```

## 💰 Financeiro

### Criar Transação
```javascript
async function createTransaction(transactionData) {
    try {
        const transaction = await api.post('/transactions', {
            date: transactionData.date,
            amount: parseFloat(transactionData.amount),
            type: transactionData.type, // 'receita' ou 'despesa'
            category: transactionData.category,
            paymentMethod: transactionData.paymentMethod,
            description: transactionData.description,
            appointmentId: transactionData.appointmentId,
            notes: transactionData.notes
        });

        // Calcular split automaticamente
        if (transactionData.type === 'receita') {
            const split = calculateSplit(transaction.amount);
            await api.post(`/transactions/${transaction.id}/split`, split);
        }

        clinicaUtils.showToast('Transação registrada!', 'success');
        return transaction;
    } catch (error) {
        clinicaUtils.showToast('Erro ao registrar transação', 'error');
        throw error;
    }
}
```

### Gerar Nota Fiscal
```javascript
async function generateInvoice(transactionId) {
    try {
        const invoice = await api.post('/invoices/generate', {
            transactionId
        });

        // Download do PDF
        const blob = await fetch(invoice.pdfUrl).then(r => r.blob());
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nota-fiscal-${invoice.number}.pdf`;
        a.click();

        clinicaUtils.showToast('Nota fiscal gerada!', 'success');
        return invoice;
    } catch (error) {
        clinicaUtils.showToast('Erro ao gerar nota fiscal', 'error');
        throw error;
    }
}
```

## 📱 WhatsApp Integration

### Enviar Confirmação
```javascript
async function sendWhatsAppConfirmation(appointmentId) {
    try {
        await api.post(`/whatsapp/send-confirmation`, {
            appointmentId
        });

        clinicaUtils.showToast('Confirmação enviada via WhatsApp!', 'success');
    } catch (error) {
        console.error('WhatsApp error:', error);
        clinicaUtils.showToast('Erro ao enviar WhatsApp', 'error');
    }
}
```

### Template de Mensagem
```javascript
function createWhatsAppMessage(appointment) {
    return `🏥 *Confirmação de Consulta*

Olá, ${appointment.patient.name}!

Sua consulta está confirmada:

📅 Data: ${formatDate(appointment.date)}
🕐 Horário: ${formatTime(appointment.startTime)}
👨‍⚕️ Médico: ${appointment.doctor.name}
📍 Local: ${appointment.clinic.address}

⚠️ Por favor, chegue com 15 minutos de antecedência.

Para cancelar ou reagendar, entre em contato: ${appointment.clinic.phone}`;
}
```

## 🎥 Telemedicina

### Criar Sala de Vídeo (Daily.co)
```javascript
async function createVideoRoom(appointmentId) {
    try {
        const room = await api.post('/telemedicine/create-room', {
            appointmentId,
            properties: {
                start_audio_off: false,
                start_video_off: false,
                max_participants: 2,
                enable_screenshare: true,
                enable_chat: true
            }
        });

        return room;
    } catch (error) {
        clinicaUtils.showToast('Erro ao criar sala', 'error');
        throw error;
    }
}
```

### Iniciar Videochamada
```javascript
async function startVideoCall(appointmentId) {
    try {
        const room = await createVideoRoom(appointmentId);
        
        // Integração com Daily.co
        const callFrame = window.DailyIframe.createFrame({
            showLeaveButton: true,
            iframeStyle: {
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 0
            }
        });

        await callFrame.join({ url: room.url });

        // Eventos
        callFrame
            .on('joined-meeting', () => {
                console.log('Joined video call');
                updateCallStatus(appointmentId, 'in_progress');
            })
            .on('left-meeting', () => {
                console.log('Left video call');
                updateCallStatus(appointmentId, 'completed');
            });

    } catch (error) {
        clinicaUtils.showToast('Erro ao iniciar chamada', 'error');
    }
}
```

## 📊 Relatórios

### Exportar Dados
```javascript
async function exportData(type, format, filters = {}) {
    try {
        const response = await fetch(
            `${API_CONFIG.baseURL}/reports/${type}/export?format=${format}`,
            {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(filters)
            }
        );

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `relatorio-${type}-${Date.now()}.${format}`;
        a.click();

        clinicaUtils.showToast('Relatório exportado!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao exportar', 'error');
    }
}

// Exemplo de uso
await exportData('financial', 'pdf', {
    startDate: '2026-01-01',
    endDate: '2026-01-31'
});
```

## 🔄 WebSocket (Real-time)

### Conexão
```javascript
class RealtimeService {
    constructor() {
        this.ws = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 3000;
    }

    connect() {
        const token = localStorage.getItem('token');
        this.ws = new WebSocket(`wss://api.clinicasaas.com/ws?token=${token}`);

        this.ws.onopen = () => {
            console.log('WebSocket connected');
            this.reconnectAttempts = 0;
        };

        this.ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            this.handleMessage(data);
        };

        this.ws.onclose = () => {
            console.log('WebSocket disconnected');
            this.reconnect();
        };

        this.ws.onerror = (error) => {
            console.error('WebSocket error:', error);
        };
    }

    handleMessage(data) {
        switch(data.type) {
            case 'NEW_APPOINTMENT':
                clinicaUtils.showToast(`Nova consulta: ${data.patient}`, 'info');
                refreshCalendar();
                break;
            
            case 'APPOINTMENT_CONFIRMED':
                clinicaUtils.showToast('Consulta confirmada via WhatsApp', 'success');
                break;
            
            case 'PAYMENT_RECEIVED':
                clinicaUtils.showToast(`Pagamento recebido: ${data.amount}`, 'success');
                updateFinancialStats();
                break;
        }
    }

    send(type, data) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({ type, data }));
        }
    }

    reconnect() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            setTimeout(() => this.connect(), this.reconnectDelay);
        }
    }

    disconnect() {
        if (this.ws) {
            this.ws.close();
        }
    }
}

// Inicializar
const realtime = new RealtimeService();
realtime.connect();
```

## 🔍 Validação e Tratamento de Erros

### Validação de Formulário
```javascript
function validatePatientForm(data) {
    const errors = {};

    if (!data.name || data.name.length < 3) {
        errors.name = 'Nome deve ter pelo menos 3 caracteres';
    }

    if (!validateCPF(data.cpf)) {
        errors.cpf = 'CPF inválido';
    }

    if (!data.phone || !validatePhone(data.phone)) {
        errors.phone = 'Telefone inválido';
    }

    if (data.email && !validateEmail(data.email)) {
        errors.email = 'E-mail inválido';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

function validateCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    if (cpf.length !== 11) return false;
    
    // Lógica de validação de CPF
    // ...
    
    return true;
}
```

### Tratamento Global de Erros
```javascript
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    
    if (event.reason?.response?.status === 401) {
        // Token expirado
        logout();
    } else {
        clinicaUtils.showToast('Erro inesperado. Tente novamente.', 'error');
    }
});
```

---

## 📝 Notas de Implementação

1. **Variáveis de Ambiente**: Use um arquivo `.env` para armazenar URLs de API e chaves
2. **Rate Limiting**: Implemente throttling/debouncing em buscas e autocompletions
3. **Caching**: Use localStorage ou IndexedDB para cache de dados frequentes
4. **Offline**: Implemente Service Workers para funcionalidade offline básica
5. **Logs**: Envie logs de erro para serviço como Sentry ou LogRocket

---

**Boas práticas de integração garantem uma aplicação robusta e confiável!**
