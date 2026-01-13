// Notifications System
// Handles real-time notifications, alerts, and user interactions

class NotificationManager {
    constructor() {
        this.notifications = [];
        this.unreadCount = 0;
        this.webSocket = null;
        this.init();
    }

    init() {
        this.loadNotifications();
        this.setupEventListeners();
        this.connectWebSocket();
        
        // Check for browser notification permission
        this.requestPermission();
    }

    // Request browser notification permission
    async requestPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            try {
                const permission = await Notification.requestPermission();
                console.log('Notification permission:', permission);
            } catch (error) {
                console.error('Error requesting notification permission:', error);
            }
        }
    }

    // Load notifications from API
    async loadNotifications() {
        try {
            const response = await clinicaAPI.get('/notifications');
            this.notifications = response.notifications || [];
            this.unreadCount = this.notifications.filter(n => !n.read).length;
            
            this.updateBadge();
            this.renderNotifications();
        } catch (error) {
            console.error('Error loading notifications:', error);
        }
    }

    // Connect to WebSocket for real-time notifications
    connectWebSocket() {
        // In production, connect to actual WebSocket server
        // this.webSocket = new WebSocket('ws://localhost:3000/notifications');
        
        // this.webSocket.onmessage = (event) => {
        //     const notification = JSON.parse(event.data);
        //     this.addNotification(notification);
        // };
        
        console.log('WebSocket connection initialized');
    }

    // Add new notification
    addNotification(notification) {
        this.notifications.unshift(notification);
        this.unreadCount++;
        
        this.updateBadge();
        this.renderNotifications();
        this.showBrowserNotification(notification);
        
        // Play sound
        this.playNotificationSound();
    }

    // Show browser notification
    showBrowserNotification(notification) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(notification.title || 'ClínicaSaaS', {
                body: notification.message,
                icon: '/assets/logo.png',
                badge: '/assets/badge.png',
                tag: notification.id,
                requireInteraction: notification.priority === 'high'
            });
        }
    }

    // Play notification sound
    playNotificationSound() {
        try {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBzaM0fPTfSwHJXjH8N2QQAoUXrTp66hVFApGn+DyvmwhBzaM0fPTfSwHJXjH8N2RQAoUXrTp66hVFApGn+DyvmwhBzaM0fPTfSwHJXjH8N2RQAoUXrTp66hVFApGn+DyvmwhBzaM0fPTfSwHJXjH8N2RQA==');
            audio.volume = 0.3;
            audio.play().catch(err => console.log('Could not play sound:', err));
        } catch (error) {
            console.error('Error playing notification sound:', error);
        }
    }

    // Update notification badge
    updateBadge() {
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            if (this.unreadCount > 0) {
                badge.textContent = this.unreadCount > 99 ? '99+' : this.unreadCount;
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }
        }
    }

    // Render notifications in dropdown
    renderNotifications() {
        const container = document.getElementById('notificationsList');
        if (!container) return;

        if (this.notifications.length === 0) {
            container.innerHTML = `
                <div class="p-8 text-center text-gray-500">
                    <i class="fas fa-bell-slash text-4xl mb-2"></i>
                    <p>Nenhuma notificação</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.notifications.map(n => this.renderNotificationItem(n)).join('');
    }

    // Render single notification item
    renderNotificationItem(notification) {
        const iconMap = {
            appointment: 'fa-calendar-check',
            payment: 'fa-dollar-sign',
            patient: 'fa-user',
            reminder: 'fa-bell',
            alert: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        const colorMap = {
            appointment: 'text-blue-600 bg-blue-100',
            payment: 'text-green-600 bg-green-100',
            patient: 'text-purple-600 bg-purple-100',
            reminder: 'text-yellow-600 bg-yellow-100',
            alert: 'text-red-600 bg-red-100',
            info: 'text-gray-600 bg-gray-100'
        };

        const icon = iconMap[notification.type] || 'fa-bell';
        const colors = colorMap[notification.type] || 'text-gray-600 bg-gray-100';
        const unreadClass = notification.read ? '' : 'bg-blue-50';

        return `
            <div class="notification-item p-4 hover:bg-gray-50 transition cursor-pointer ${unreadClass}" 
                 data-id="${notification.id}" 
                 onclick="notificationManager.markAsRead('${notification.id}')">
                <div class="flex items-start space-x-3">
                    <div class="w-10 h-10 ${colors} rounded-lg flex items-center justify-center flex-shrink-0">
                        <i class="fas ${icon}"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-gray-900">
                            ${notification.title || 'Notificação'}
                        </p>
                        <p class="text-sm text-gray-600 mt-1">
                            ${notification.message}
                        </p>
                        <p class="text-xs text-gray-400 mt-1">
                            ${this.getTimeAgo(notification.timestamp)}
                        </p>
                    </div>
                    ${!notification.read ? '<div class="w-2 h-2 bg-blue-600 rounded-full"></div>' : ''}
                </div>
            </div>
        `;
    }

    // Mark notification as read
    async markAsRead(notificationId) {
        try {
            await clinicaAPI.put(`/notifications/${notificationId}/read`);
            
            const notification = this.notifications.find(n => n.id === notificationId);
            if (notification && !notification.read) {
                notification.read = true;
                this.unreadCount--;
                this.updateBadge();
                this.renderNotifications();
            }

            // Handle notification action
            if (notification.action) {
                this.handleNotificationAction(notification.action);
            }
        } catch (error) {
            console.error('Error marking notification as read:', error);
        }
    }

    // Mark all as read
    async markAllAsRead() {
        try {
            await clinicaAPI.put('/notifications/read-all');
            
            this.notifications.forEach(n => n.read = true);
            this.unreadCount = 0;
            this.updateBadge();
            this.renderNotifications();
            
            clinicaUtils.showToast('Todas as notificações foram marcadas como lidas', 'success');
        } catch (error) {
            clinicaUtils.showToast('Erro ao marcar notificações como lidas', 'error');
        }
    }

    // Delete notification
    async deleteNotification(notificationId) {
        try {
            await clinicaAPI.delete(`/notifications/${notificationId}`);
            
            this.notifications = this.notifications.filter(n => n.id !== notificationId);
            this.renderNotifications();
            
            clinicaUtils.showToast('Notificação removida', 'success');
        } catch (error) {
            clinicaUtils.showToast('Erro ao remover notificação', 'error');
        }
    }

    // Handle notification action
    handleNotificationAction(action) {
        switch (action.type) {
            case 'navigate':
                window.location.href = action.url;
                break;
            case 'openModal':
                // Open specific modal
                console.log('Opening modal:', action.modalId);
                break;
            case 'api':
                // Make API call
                clinicaAPI.post(action.endpoint, action.data);
                break;
            default:
                console.log('Unknown action:', action);
        }
    }

    // Get time ago string
    getTimeAgo(timestamp) {
        const now = new Date();
        const time = new Date(timestamp);
        const diff = Math.floor((now - time) / 1000); // seconds

        if (diff < 60) return 'Agora mesmo';
        if (diff < 3600) return `${Math.floor(diff / 60)} min atrás`;
        if (diff < 86400) return `${Math.floor(diff / 3600)} hora(s) atrás`;
        if (diff < 604800) return `${Math.floor(diff / 86400)} dia(s) atrás`;
        
        return time.toLocaleDateString('pt-BR');
    }

    // Setup event listeners
    setupEventListeners() {
        // Notification bell click
        const bellBtn = document.getElementById('notificationBell');
        const dropdown = document.getElementById('notificationDropdown');

        if (bellBtn && dropdown) {
            bellBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdown.classList.toggle('hidden');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target) && e.target !== bellBtn) {
                    dropdown.classList.add('hidden');
                }
            });
        }

        // Mark all as read button
        const markAllBtn = document.getElementById('markAllAsRead');
        if (markAllBtn) {
            markAllBtn.addEventListener('click', () => this.markAllAsRead());
        }
    }

    // Simulate notification (for testing)
    simulateNotification(type = 'appointment') {
        const mockNotifications = {
            appointment: {
                id: Date.now().toString(),
                type: 'appointment',
                title: 'Nova Consulta Agendada',
                message: 'Maria Santos agendou uma consulta para amanhã às 10h',
                timestamp: new Date().toISOString(),
                read: false,
                action: {
                    type: 'navigate',
                    url: 'agenda.html'
                }
            },
            payment: {
                id: Date.now().toString(),
                type: 'payment',
                title: 'Pagamento Recebido',
                message: 'Pagamento de R$ 250,00 confirmado',
                timestamp: new Date().toISOString(),
                read: false
            },
            reminder: {
                id: Date.now().toString(),
                type: 'reminder',
                title: 'Lembrete',
                message: 'Você tem 3 consultas agendadas para hoje',
                timestamp: new Date().toISOString(),
                read: false
            }
        };

        this.addNotification(mockNotifications[type] || mockNotifications.appointment);
    }
}

// Initialize notification manager
const notificationManager = new NotificationManager();

// Expose globally for testing
window.notificationManager = notificationManager;

console.log('Notifications module loaded ✓');
