// ClínicaSaaS - Main Application JavaScript
// This file contains shared functionality across all pages

// Utility Functions
const utils = {
    // Format currency
    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    },

    // Format date
    formatDate(date) {
        return new Intl.DateTimeFormat('pt-BR').format(new Date(date));
    },

    // Format date with time
    formatDateTime(date) {
        return new Intl.DateTimeFormat('pt-BR', {
            dateStyle: 'short',
            timeStyle: 'short'
        }).format(new Date(date));
    },

    // Show toast notification
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="flex items-center">
                <div class="flex-shrink-0">
                    ${this.getToastIcon(type)}
                </div>
                <div class="ml-3 flex-1">
                    <p class="text-sm font-medium text-gray-900">${message}</p>
                </div>
                <button class="ml-4 text-gray-400 hover:text-gray-500" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 5000);
    },

    getToastIcon(type) {
        const icons = {
            success: '<i class="fas fa-check-circle text-green-600 text-xl"></i>',
            error: '<i class="fas fa-times-circle text-red-600 text-xl"></i>',
            warning: '<i class="fas fa-exclamation-triangle text-yellow-600 text-xl"></i>',
            info: '<i class="fas fa-info-circle text-blue-600 text-xl"></i>'
        };
        return icons[type] || icons.info;
    },

    // Loading state
    setLoading(element, loading = true) {
        if (loading) {
            element.classList.add('loading');
            element.disabled = true;
        } else {
            element.classList.remove('loading');
            element.disabled = false;
        }
    },

    // Confirm dialog
    async confirm(message) {
        return window.confirm(message);
    }
};

// Sidebar Toggle for Mobile
document.addEventListener('DOMContentLoaded', () => {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle && sidebar) {
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);

        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }

    // Close mobile sidebar when clicking on a link
    const sidebarLinks = document.querySelectorAll('#sidebar a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 1024) {
                sidebar?.classList.remove('active');
                document.querySelector('.sidebar-overlay')?.classList.remove('active');
            }
        });
    });
});

// Search functionality
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(e.target.value);
        }, 500);
    });
}

function performSearch(query) {
    console.log('Searching for:', query);
    // In production, this would make an API call
    // For now, it's just a placeholder
}

// Global keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for quick search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const globalSearch = document.querySelector('header input[type="text"]');
        if (globalSearch) {
            globalSearch.focus();
        }
    }

    // Escape to close modals
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('[id$="Modal"]:not(.hidden)');
        openModals.forEach(modal => {
            modal.classList.add('hidden');
        });
    }
});

// Auto-save functionality (debounced)
function createAutoSave(callback, delay = 2000) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => callback.apply(this, args), delay);
    };
}

// Form validation helper
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
        }
    });

    return isValid;
}

// API Mock Functions (to be replaced with real API calls)
const api = {
    async get(endpoint) {
        console.log('GET:', endpoint);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return { success: true, data: [] };
    },

    async post(endpoint, data) {
        console.log('POST:', endpoint, data);
        await new Promise(resolve => setTimeout(resolve, 500));
        return { success: true, data: {} };
    },

    async put(endpoint, data) {
        console.log('PUT:', endpoint, data);
        await new Promise(resolve => setTimeout(resolve, 500));
        return { success: true, data: {} };
    },

    async delete(endpoint) {
        console.log('DELETE:', endpoint);
        await new Promise(resolve => setTimeout(resolve, 500));
        return { success: true };
    }
};

// WebSocket connection (for real-time updates)
class RealtimeConnection {
    constructor() {
        this.ws = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
    }

    connect() {
        // In production, connect to actual WebSocket server
        console.log('WebSocket connection would be established here');
        // this.ws = new WebSocket('ws://localhost:3000');
        
        // this.ws.onmessage = (event) => {
        //     const data = JSON.parse(event.data);
        //     this.handleMessage(data);
        // };

        // this.ws.onclose = () => {
        //     this.reconnect();
        // };
    }

    handleMessage(data) {
        switch(data.type) {
            case 'NEW_APPOINTMENT':
                utils.showToast('Novo agendamento recebido!', 'info');
                break;
            case 'APPOINTMENT_CONFIRMED':
                utils.showToast('Consulta confirmada via WhatsApp', 'success');
                break;
            case 'PAYMENT_RECEIVED':
                utils.showToast('Pagamento confirmado', 'success');
                break;
        }
    }

    reconnect() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            setTimeout(() => this.connect(), 3000);
        }
    }
}

// Initialize realtime connection
// const realtime = new RealtimeConnection();
// realtime.connect();

// Export utilities for use in other files
window.clinicaUtils = utils;
window.clinicaAPI = api;

console.log('ClínicaSaaS initialized successfully ✓');
