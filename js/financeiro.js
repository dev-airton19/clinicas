// Financeiro Page Logic
// Handles financial transactions, reports, and charts

document.addEventListener('DOMContentLoaded', () => {
    
    // Transaction Modal
    const newTransactionBtn = document.getElementById('newTransactionBtn');
    const transactionModal = document.getElementById('transactionModal');
    const closeTransactionModal = document.getElementById('closeTransactionModal');
    const cancelTransactionBtn = document.getElementById('cancelTransactionBtn');
    const transactionForm = document.getElementById('transactionForm');

    if (newTransactionBtn && transactionModal) {
        newTransactionBtn.addEventListener('click', () => {
            transactionModal.classList.remove('hidden');
        });
    }

    if (closeTransactionModal && transactionModal) {
        closeTransactionModal.addEventListener('click', () => {
            transactionModal.classList.add('hidden');
        });
    }

    if (cancelTransactionBtn && transactionModal) {
        cancelTransactionBtn.addEventListener('click', () => {
            transactionModal.classList.add('hidden');
        });
    }

    // Transaction form submission
    if (transactionForm) {
        transactionForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(transactionForm);
            const data = Object.fromEntries(formData);
            
            console.log('Creating transaction:', data);
            
            const submitBtn = transactionForm.querySelector('button[type="submit"]');
            clinicaUtils.setLoading(submitBtn, true);
            
            try {
                await clinicaAPI.post('/transactions', data);
                
                clinicaUtils.showToast('Transação registrada com sucesso!', 'success');
                transactionModal.classList.add('hidden');
                transactionForm.reset();
                
                // Refresh transactions
                loadTransactions();
                updateFinancialStats();
            } catch (error) {
                clinicaUtils.showToast('Erro ao registrar transação', 'error');
            } finally {
                clinicaUtils.setLoading(submitBtn, false);
            }
        });
    }

    // Initialize cash flow chart
    initializeCashFlowChart();
    
    // Initialize split chart
    initializeSplitChart();
    
    // Load initial data
    loadTransactions();
    updateFinancialStats();
});

// Initialize Cash Flow Chart
function initializeCashFlowChart() {
    const ctx = document.getElementById('cashFlowChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
            datasets: [{
                label: 'Entradas',
                data: [12500, 15200, 13800, 10950],
                backgroundColor: '#10b981',
                borderRadius: 6
            }, {
                label: 'Saídas',
                data: [3500, 3200, 4100, 3300],
                backgroundColor: '#ef4444',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + clinicaUtils.formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + (value / 1000) + 'k';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Initialize Split Chart (Distribuição de Receitas)
function initializeSplitChart() {
    const ctx = document.getElementById('splitChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Consultas', 'Exames', 'Procedimentos', 'Telemedicina', 'Outros'],
            datasets: [{
                label: 'Receitas (%)',
                data: [45, 25, 15, 10, 5],
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderColor: '#3b82f6',
                borderWidth: 3,
                pointBackgroundColor: '#3b82f6',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed.y || 0;
                            return label + ': ' + value + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Load transactions
async function loadTransactions(filters = {}) {
    try {
        const transactions = await clinicaAPI.get('/transactions', filters);
        displayTransactions(transactions);
    } catch (error) {
        console.error('Error loading transactions:', error);
        clinicaUtils.showToast('Erro ao carregar transações', 'error');
    }
}

// Display transactions in table
function displayTransactions(transactions) {
    console.log('Displaying transactions:', transactions);
    // In production, this would update the table dynamically
}

// Update financial statistics
async function updateFinancialStats() {
    try {
        const stats = await clinicaAPI.get('/reports/stats');
        console.log('Financial stats:', stats);
        
        // Update UI with stats
        // In production, this would update the stat cards
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Generate invoice
async function generateInvoice(transactionId) {
    try {
        console.log('Generating invoice for transaction:', transactionId);
        clinicaUtils.showToast('Gerando nota fiscal...', 'info');
        
        const invoice = await clinicaAPI.post(`/invoices/generate`, {
            transactionId: transactionId
        });
        
        clinicaUtils.showToast('Nota fiscal gerada com sucesso!', 'success');
        
        // In production, this would download or display the invoice
        console.log('Invoice generated:', invoice);
    } catch (error) {
        clinicaUtils.showToast('Erro ao gerar nota fiscal', 'error');
    }
}

// Export financial report
async function exportFinancialReport(format = 'pdf', period = 'month') {
    try {
        console.log(`Exporting ${period} report as ${format}`);
        clinicaUtils.showToast('Gerando relatório...', 'info');
        
        await clinicaAPI.get(`/reports/export?format=${format}&period=${period}`);
        
        clinicaUtils.showToast('Relatório exportado com sucesso!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao exportar relatório', 'error');
    }
}

// Calculate split payment
function calculateSplit(amount, clinicPercentage = 60) {
    const clinicSplit = (amount * clinicPercentage) / 100;
    const doctorSplit = amount - clinicSplit;
    
    return {
        clinic: clinicSplit,
        doctor: doctorSplit,
        clinicFormatted: clinicaUtils.formatCurrency(clinicSplit),
        doctorFormatted: clinicaUtils.formatCurrency(doctorSplit)
    };
}

// Format currency input
function formatCurrencyInput(input) {
    let value = input.value.replace(/\D/g, '');
    value = (parseInt(value) / 100).toFixed(2);
    
    input.value = 'R$ ' + value.replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Apply currency mask to inputs
document.querySelectorAll('input[placeholder*="R$"]').forEach(input => {
    input.addEventListener('input', function() {
        formatCurrencyInput(this);
    });
});

// Filter transactions by date range
function filterByDateRange(startDate, endDate) {
    console.log('Filtering transactions:', { startDate, endDate });
    loadTransactions({ startDate, endDate });
}

// Get financial summary
async function getFinancialSummary(period = 'month') {
    try {
        const summary = await clinicaAPI.get(`/reports/summary?period=${period}`);
        
        return {
            revenue: summary.revenue || 0,
            expenses: summary.expenses || 0,
            profit: summary.profit || 0,
            transactions: summary.transactions || 0
        };
    } catch (error) {
        console.error('Error getting financial summary:', error);
        return null;
    }
}

// Payment method distribution
function getPaymentMethodStats() {
    return {
        credit: { amount: 28500, percentage: 54 },
        debit: { amount: 12300, percentage: 23 },
        pix: { amount: 8650, percentage: 16 },
        cash: { amount: 3000, percentage: 7 }
    };
}

console.log('Financeiro module loaded ✓');
