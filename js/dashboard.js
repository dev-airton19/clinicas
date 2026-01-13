// Dashboard Page Logic
// Handles dashboard metrics, recent activities, and real-time updates

document.addEventListener('DOMContentLoaded', () => {
    
    // Load dashboard data
    loadDashboardMetrics();
    loadTodaysAppointments();
    loadRecentActivities();
    loadNotifications();

    // Auto-refresh every 30 seconds
    setInterval(() => {
        refreshDashboard();
    }, 30000);

    // Quick action buttons
    const quickNewAppointmentBtn = document.getElementById('quickNewAppointment');
    const quickNewPatientBtn = document.getElementById('quickNewPatient');
    const quickNewTransactionBtn = document.getElementById('quickNewTransaction');

    if (quickNewAppointmentBtn) {
        quickNewAppointmentBtn.addEventListener('click', () => {
            window.location.href = 'agenda.html?action=new';
        });
    }

    if (quickNewPatientBtn) {
        quickNewPatientBtn.addEventListener('click', () => {
            window.location.href = 'pacientes.html?action=new';
        });
    }

    if (quickNewTransactionBtn) {
        quickNewTransactionBtn.addEventListener('click', () => {
            window.location.href = 'financeiro.html?action=new';
        });
    }
});

// Load dashboard metrics
async function loadDashboardMetrics() {
    try {
        const metrics = await clinicaAPI.get('/dashboard/metrics');
        updateMetricsCards(metrics);
    } catch (error) {
        console.error('Error loading metrics:', error);
    }
}

// Update metrics cards
function updateMetricsCards(metrics) {
    const mockMetrics = {
        revenue: {
            value: 52680,
            change: 12.5,
            trend: 'up'
        },
        appointments: {
            value: 248,
            change: 8.3,
            trend: 'up'
        },
        occupancy: {
            value: 87,
            change: -2.1,
            trend: 'down'
        },
        satisfaction: {
            value: 4.8,
            change: 5.2,
            trend: 'up'
        }
    };

    console.log('Metrics:', metrics || mockMetrics);

    // In production, update the actual DOM elements
    // const revenueCard = document.getElementById('revenueValue');
    // if (revenueCard) {
    //     revenueCard.textContent = clinicaUtils.formatCurrency(metrics.revenue.value);
    // }
}

// Load today's appointments
async function loadTodaysAppointments() {
    try {
        const appointments = await clinicaAPI.get('/appointments/today');
        displayTodaysAppointments(appointments);
    } catch (error) {
        console.error('Error loading appointments:', error);
    }
}

// Display today's appointments
function displayTodaysAppointments(appointments) {
    const mockAppointments = [
        {
            id: 1,
            time: '09:00',
            patient: 'Maria Santos',
            type: 'Retorno',
            status: 'confirmed'
        },
        {
            id: 2,
            time: '10:30',
            patient: 'Carlos Lima',
            type: 'Primeira Consulta',
            status: 'pending'
        },
        {
            id: 3,
            time: '14:00',
            patient: 'Ana Costa',
            type: 'Telemedicina',
            status: 'confirmed'
        }
    ];

    console.log('Todays appointments:', appointments || mockAppointments);
}

// Load recent activities
async function loadRecentActivities() {
    try {
        const activities = await clinicaAPI.get('/activities/recent');
        displayRecentActivities(activities);
    } catch (error) {
        console.error('Error loading activities:', error);
    }
}

// Display recent activities
function displayRecentActivities(activities) {
    const mockActivities = [
        {
            type: 'appointment',
            message: 'Nova consulta agendada com Maria Santos',
            time: '5 min atrás',
            icon: 'calendar-plus',
            color: 'blue'
        },
        {
            type: 'payment',
            message: 'Pagamento recebido - R$ 250,00',
            time: '12 min atrás',
            icon: 'dollar-sign',
            color: 'green'
        },
        {
            type: 'patient',
            message: 'Novo paciente cadastrado: João Silva',
            time: '1 hora atrás',
            icon: 'user-plus',
            color: 'purple'
        }
    ];

    console.log('Recent activities:', activities || mockActivities);
}

// Load notifications
async function loadNotifications() {
    try {
        const notifications = await clinicaAPI.get('/notifications');
        displayNotifications(notifications);
        updateNotificationBadge(notifications.unread);
    } catch (error) {
        console.error('Error loading notifications:', error);
    }
}

// Display notifications
function displayNotifications(notifications) {
    console.log('Notifications:', notifications);
}

// Update notification badge
function updateNotificationBadge(count) {
    const badge = document.getElementById('notificationBadge');
    if (badge && count > 0) {
        badge.textContent = count > 99 ? '99+' : count;
        badge.classList.remove('hidden');
    }
}

// Refresh dashboard
async function refreshDashboard() {
    console.log('Refreshing dashboard...');
    
    await Promise.all([
        loadDashboardMetrics(),
        loadTodaysAppointments(),
        loadRecentActivities()
    ]);
}

// Export dashboard report
async function exportDashboard(format = 'pdf') {
    try {
        clinicaUtils.showToast('Gerando relatório do dashboard...', 'info');
        
        const data = await clinicaAPI.get(`/dashboard/export?format=${format}`);
        
        clinicaUtils.showToast('Relatório exportado com sucesso!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao exportar relatório', 'error');
    }
}

// Get dashboard summary for specific period
async function getDashboardSummary(period = 'month') {
    try {
        const summary = await clinicaAPI.get(`/dashboard/summary?period=${period}`);
        return summary;
    } catch (error) {
        console.error('Error getting dashboard summary:', error);
        return null;
    }
}

// Calculate statistics
function calculateStats(data) {
    const total = data.reduce((acc, curr) => acc + curr.value, 0);
    const average = total / data.length;
    const max = Math.max(...data.map(d => d.value));
    const min = Math.min(...data.map(d => d.value));
    
    return {
        total,
        average: average.toFixed(2),
        max,
        min
    };
}

// Format metric change
function formatMetricChange(change) {
    const prefix = change > 0 ? '+' : '';
    const color = change > 0 ? 'text-green-600' : 'text-red-600';
    const icon = change > 0 ? 'fa-arrow-up' : 'fa-arrow-down';
    
    return {
        text: `${prefix}${change}%`,
        color,
        icon
    };
}

// Get greeting based on time
function getGreeting() {
    const hour = new Date().getHours();
    
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
}

// Display greeting
function displayGreeting() {
    const greeting = getGreeting();
    const greetingElement = document.getElementById('greeting');
    
    if (greetingElement) {
        greetingElement.textContent = greeting;
    }
}

// Initialize greeting
displayGreeting();

console.log('Dashboard module loaded ✓');
