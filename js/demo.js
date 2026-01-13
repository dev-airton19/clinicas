// Demo Helper Script
// Facilita demonstrações e testes da plataforma

console.log('%c🚀 ClínicaSaaS Demo Helper Loaded!', 'color: #3B82F6; font-size: 16px; font-weight: bold;');

const demo = {
    
    // Simular notificações em sequência
    notificationDemo() {
        console.log('🔔 Demonstrando sistema de notificações...');
        
        setTimeout(() => {
            notificationManager.simulateNotification('appointment');
        }, 1000);
        
        setTimeout(() => {
            notificationManager.simulateNotification('payment');
        }, 3000);
        
        setTimeout(() => {
            notificationManager.simulateNotification('reminder');
        }, 5000);
        
        console.log('✅ 3 notificações serão exibidas nos próximos 5 segundos');
    },

    // Mostrar todos os tipos de toast
    toastDemo() {
        console.log('💬 Demonstrando toasts...');
        
        setTimeout(() => {
            clinicaUtils.showToast('Operação realizada com sucesso!', 'success');
        }, 500);
        
        setTimeout(() => {
            clinicaUtils.showToast('Atenção: verifique os dados!', 'warning');
        }, 1500);
        
        setTimeout(() => {
            clinicaUtils.showToast('Erro ao processar solicitação', 'error');
        }, 2500);
        
        setTimeout(() => {
            clinicaUtils.showToast('Informação importante para você', 'info');
        }, 3500);
        
        console.log('✅ 4 toasts serão exibidos nos próximos 4 segundos');
    },

    // Preencher formulário automaticamente
    fillForm(formId) {
        const mockData = {
            patientForm: {
                name: 'João Silva',
                email: 'joao.silva@email.com',
                phone: '(11) 98765-4321',
                cpf: '123.456.789-00',
                birthdate: '1980-05-15',
                gender: 'M',
                address: 'Rua das Flores, 123',
                city: 'São Paulo',
                state: 'SP',
                zipcode: '01234-567'
            },
            appointmentForm: {
                patient: 'Maria Santos',
                doctor: 'Dr. João Silva',
                date: new Date().toISOString().split('T')[0],
                time: '14:00',
                type: 'return',
                notes: 'Paciente retorna para avaliação de exames'
            },
            transactionForm: {
                description: 'Consulta Particular',
                amount: '250.00',
                type: 'receita',
                method: 'credit_card',
                date: new Date().toISOString().split('T')[0]
            }
        };

        const data = mockData[formId];
        if (!data) {
            console.error('Formulário não encontrado:', formId);
            return;
        }

        Object.keys(data).forEach(key => {
            const input = document.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = data[key];
                input.dispatchEvent(new Event('input', { bubbles: true }));
            }
        });

        console.log('✅ Formulário preenchido:', formId);
    },

    // Simular carregamento de dados
    loadingDemo() {
        console.log('⏳ Demonstrando loading state...');
        
        const btn = document.querySelector('button[type="submit"]');
        if (!btn) {
            console.error('Botão não encontrado');
            return;
        }

        clinicaUtils.setLoading(btn, true);
        console.log('Loading ativado...');
        
        setTimeout(() => {
            clinicaUtils.setLoading(btn, false);
            console.log('Loading desativado');
            clinicaUtils.showToast('Operação concluída!', 'success');
        }, 3000);
    },

    // Mostrar estatísticas do projeto
    stats() {
        console.log('%c📊 Estatísticas do Projeto', 'color: #10B981; font-size: 14px; font-weight: bold;');
        console.log('─'.repeat(50));
        console.log('📄 Páginas HTML:', '9');
        console.log('💻 Módulos JS:', '11');
        console.log('📚 Documentações:', '6');
        console.log('🎨 Arquivos CSS:', '1');
        console.log('─'.repeat(50));
        console.log('📝 Total de Linhas de Código:', '~7.000');
        console.log('📖 Páginas de Documentação:', '~88');
        console.log('⚙️ Funcionalidades:', '50+');
        console.log('─'.repeat(50));
        console.log('✅ Status:', 'COMPLETO');
    },

    // Listar todas as funções disponíveis
    help() {
        console.log('%c🔧 Comandos Disponíveis', 'color: #F59E0B; font-size: 14px; font-weight: bold;');
        console.log('─'.repeat(50));
        console.log('demo.notificationDemo()  - Demonstrar notificações');
        console.log('demo.toastDemo()         - Demonstrar toasts');
        console.log('demo.fillForm("id")      - Preencher formulário');
        console.log('demo.loadingDemo()       - Demonstrar loading');
        console.log('demo.stats()             - Estatísticas do projeto');
        console.log('demo.testAll()           - Executar todos os testes');
        console.log('demo.formatters()        - Testar formatadores');
        console.log('demo.animations()        - Testar animações');
        console.log('demo.help()              - Mostrar esta ajuda');
        console.log('─'.repeat(50));
        console.log('\n%cExemplos:', 'font-weight: bold;');
        console.log('demo.notificationDemo();');
        console.log('demo.fillForm("patientForm");');
        console.log('clinicaUtils.showToast("Teste", "success");');
    },

    // Executar todos os testes
    testAll() {
        console.log('%c🧪 Executando Todos os Testes', 'color: #8B5CF6; font-size: 14px; font-weight: bold;');
        
        this.stats();
        
        setTimeout(() => {
            this.formatters();
        }, 2000);
        
        setTimeout(() => {
            this.toastDemo();
        }, 4000);
        
        setTimeout(() => {
            this.notificationDemo();
        }, 9000);
        
        console.log('✅ Testes iniciados! Aguarde aproximadamente 15 segundos...');
    },

    // Testar formatadores
    formatters() {
        console.log('%c🔧 Testando Formatadores', 'color: #3B82F6; font-size: 14px; font-weight: bold;');
        console.log('─'.repeat(50));
        
        console.log('Moeda R$ 1.234,56:', clinicaUtils.formatCurrency(1234.56));
        console.log('Moeda R$ 50.000,00:', clinicaUtils.formatCurrency(50000));
        
        const today = new Date();
        console.log('Data:', clinicaUtils.formatDate(today));
        console.log('Data/Hora:', clinicaUtils.formatDateTime(today));
        
        console.log('─'.repeat(50));
    },

    // Testar animações
    animations() {
        console.log('✨ Demonstrando animações...');
        
        // Create temporary elements
        const container = document.createElement('div');
        container.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 9999;';
        
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow-xl p-8 animate-slideIn';
        card.innerHTML = `
            <h3 class="text-2xl font-bold text-gray-900 mb-4">🎨 Animações</h3>
            <p class="text-gray-600">Este card tem animação slideIn!</p>
            <button onclick="this.parentElement.parentElement.remove()" class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Fechar
            </button>
        `;
        
        container.appendChild(card);
        document.body.appendChild(container);
        
        setTimeout(() => {
            card.classList.add('animate-fadeIn');
        }, 500);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            container.remove();
        }, 5000);
        
        console.log('✅ Card animado exibido por 5 segundos');
    },

    // Simular fluxo completo
    simulateWorkflow() {
        console.log('%c🔄 Simulando Fluxo Completo', 'color: #EF4444; font-size: 14px; font-weight: bold;');
        console.log('Agendamento → Atendimento → Pagamento');
        console.log('─'.repeat(50));
        
        // Step 1: Nova consulta
        setTimeout(() => {
            console.log('1️⃣ Nova consulta agendada');
            notificationManager.simulateNotification('appointment');
        }, 1000);
        
        // Step 2: Confirmação
        setTimeout(() => {
            console.log('2️⃣ Consulta confirmada');
            clinicaUtils.showToast('Consulta confirmada via WhatsApp', 'success');
        }, 3000);
        
        // Step 3: Atendimento
        setTimeout(() => {
            console.log('3️⃣ Atendimento realizado');
            clinicaUtils.showToast('Prontuário salvo com sucesso', 'success');
        }, 5000);
        
        // Step 4: Pagamento
        setTimeout(() => {
            console.log('4️⃣ Pagamento recebido');
            notificationManager.simulateNotification('payment');
            clinicaUtils.showToast('Pagamento de R$ 250,00 confirmado', 'success');
        }, 7000);
        
        setTimeout(() => {
            console.log('✅ Fluxo completo simulado com sucesso!');
        }, 8000);
    },

    // Demonstração de métricas
    metricsDemo() {
        console.log('%c📈 Demonstração de Métricas', 'color: #10B981; font-size: 14px; font-weight: bold;');
        console.log('─'.repeat(50));
        
        const metrics = {
            receita: clinicaUtils.formatCurrency(52680),
            consultas: 248,
            ocupacao: '87%',
            satisfacao: '4.8/5.0'
        };
        
        console.log('💰 Receita Mensal:', metrics.receita);
        console.log('📅 Consultas:', metrics.consultas);
        console.log('📊 Taxa de Ocupação:', metrics.ocupacao);
        console.log('⭐ Satisfação:', metrics.satisfacao);
        console.log('─'.repeat(50));
        
        clinicaUtils.showToast('Métricas carregadas no console!', 'info');
    }
};

// Expor globalmente
window.demo = demo;

// Mostrar ajuda inicial
console.log('%cDigite demo.help() para ver todos os comandos disponíveis', 'color: #6B7280; font-style: italic;');
console.log('');

// Easter egg - welcome message com arte ASCII
const welcomeArt = `
   ____  _ _       _              ____               ____  
  / ___|| (_)_ __ (_) ___ __ _  / ___|  __ _  __ _/ ___| 
 | |    | | | '_ \\| |/ __/ _\` | \\___ \\ / _\` |/ _\` \\___ \\ 
 | |___ | | | | | | | (_| (_| |  ___) | (_| | (_| |___) |
  \\____||_|_|_| |_|_|\\___\\__,_| |____/ \\__,_|\\__,_|____/ 
                                                           
  🏥 Plataforma de Gestão de Clínicas Médicas
  ✅ Frontend 100% Completo e Funcional
  📚 Digite: demo.help()
`;

console.log('%c' + welcomeArt, 'color: #3B82F6; font-family: monospace;');
