// Financial Access Authentication Module
// Handles authentication to access financial section

// Credenciais autorizadas (em produção, isso deve vir do backend)
const AUTHORIZED_USERS = {
    'admin': { password: 'admin123', name: 'Administrador' },
    'financeiro': { password: 'fin123', name: 'Gestor Financeiro' },
    'diretor': { password: 'dir123', name: 'Diretor Clínico' }
};

// Chave de sessão para acesso financeiro
const FINANCIAL_ACCESS_KEY = 'clinica_financial_access';
const SESSION_DURATION = 30 * 60 * 1000; // 30 minutos

// Verificar se usuário tem acesso ao financeiro
function hasFinancialAccess() {
    const access = localStorage.getItem(FINANCIAL_ACCESS_KEY);
    
    if (!access) {
        return false;
    }
    
    try {
        const accessData = JSON.parse(access);
        const now = new Date().getTime();
        
        // Verificar se a sessão ainda é válida
        if (now - accessData.timestamp > SESSION_DURATION) {
            // Sessão expirou
            localStorage.removeItem(FINANCIAL_ACCESS_KEY);
            return false;
        }
        
        return true;
    } catch (error) {
        console.error('Erro ao verificar acesso financeiro:', error);
        localStorage.removeItem(FINANCIAL_ACCESS_KEY);
        return false;
    }
}

// Autenticar usuário para acesso financeiro
function authenticateFinancialAccess(username, password) {
    const user = AUTHORIZED_USERS[username];
    
    if (!user || user.password !== password) {
        return {
            success: false,
            message: 'Credenciais inválidas'
        };
    }
    
    // Salvar acesso na sessão
    const accessData = {
        username: username,
        name: user.name,
        timestamp: new Date().getTime()
    };
    
    localStorage.setItem(FINANCIAL_ACCESS_KEY, JSON.stringify(accessData));
    
    return {
        success: true,
        message: 'Acesso autorizado',
        user: user
    };
}

// Remover acesso financeiro (logout)
function revokeFinancialAccess() {
    localStorage.removeItem(FINANCIAL_ACCESS_KEY);
}

// Obter informações do usuário com acesso financeiro
function getFinancialUser() {
    const access = localStorage.getItem(FINANCIAL_ACCESS_KEY);
    
    if (!access) {
        return null;
    }
    
    try {
        const accessData = JSON.parse(access);
        return accessData;
    } catch (error) {
        return null;
    }
}

// Mostrar modal de autenticação
function showFinancialAuthModal() {
    // Criar modal de autenticação
    const modalHTML = `
        <div id="financialAuthModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4">
                <div class="p-6 border-b border-gray-200">
                    <div class="flex items-center justify-between">
                        <h2 class="text-xl font-bold text-gray-900">
                            <i class="fas fa-lock text-blue-600 mr-2"></i>
                            Acesso Restrito - Administrativo
                        </h2>
                    </div>
                    <p class="text-sm text-gray-600 mt-2">
                        Esta seção requer autorização especial. Por favor, insira suas credenciais.
                    </p>
                </div>
                
                <form id="financialAuthForm" class="p-6">
                    <div id="authError" class="hidden mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p class="text-sm text-red-700">
                            <i class="fas fa-exclamation-circle mr-2"></i>
                            <span id="authErrorMessage"></span>
                        </p>
                    </div>
                    
                    <div class="mb-4">
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Usuário
                        </label>
                        <input type="text" id="finUsername" name="username" required
                               class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                               placeholder="Digite seu usuário">
                    </div>
                    
                    <div class="mb-6">
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Senha
                        </label>
                        <input type="password" id="finPassword" name="password" required
                               class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                               placeholder="Digite sua senha">
                    </div>
                    
                    <div class="flex items-center justify-between">
                        <a href="index.html" class="text-sm text-gray-600 hover:text-gray-900">
                            <i class="fas fa-arrow-left mr-1"></i>
                            Voltar ao Dashboard
                        </a>
                        <button type="submit" 
                                class="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
                            <i class="fas fa-sign-in-alt mr-2"></i>
                            Entrar
                        </button>
                    </div>
                </form>
                
                <div class="px-6 pb-6">
                    <div class="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p class="text-xs text-gray-600 font-medium mb-2">
                            <i class="fas fa-info-circle mr-1"></i>
                            Credenciais de Demonstração:
                        </p>
                        <div class="space-y-1 text-xs text-gray-500">
                            <p><strong>Usuário:</strong> admin</p>
                            <p><strong>Senha:</strong> admin123</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Adicionar modal ao body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Adicionar event listener ao formulário
    const form = document.getElementById('financialAuthForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = document.getElementById('finUsername').value;
        const password = document.getElementById('finPassword').value;
        
        const result = authenticateFinancialAccess(username, password);
        
        if (result.success) {
            // Sucesso - remover modal e mostrar conteúdo
            document.getElementById('financialAuthModal').remove();
            
            // Mostrar conteúdo financeiro
            const mainContent = document.getElementById('financialContent');
            if (mainContent) {
                mainContent.classList.remove('hidden');
            }
            
            // Mostrar toast de sucesso
            if (typeof clinicaUtils !== 'undefined' && clinicaUtils.showToast) {
                clinicaUtils.showToast(`Bem-vindo, ${result.user.name}!`, 'success');
            }
            
            // Adicionar informações do usuário no header
            updateFinancialHeader(result.user.name);
            
        } else {
            // Erro - mostrar mensagem
            const errorDiv = document.getElementById('authError');
            const errorMessage = document.getElementById('authErrorMessage');
            
            errorMessage.textContent = result.message;
            errorDiv.classList.remove('hidden');
            
            // Limpar senha
            document.getElementById('finPassword').value = '';
            
            // Remover erro após 3 segundos
            setTimeout(() => {
                errorDiv.classList.add('hidden');
            }, 3000);
        }
    });
    
    // Focus no campo de usuário
    setTimeout(() => {
        document.getElementById('finUsername').focus();
    }, 100);
}

// Atualizar header com informações do usuário autorizado
function updateFinancialHeader(userName) {
    // Função desabilitada - não mostra badge de usuário
    return;
}

// Logout do financeiro
function logoutFinancial() {
    if (confirm('Deseja realmente sair da seção administrativa?')) {
        revokeFinancialAccess();
        window.location.href = 'index.html';
    }
}

// Proteger links para o financeiro
function protectFinancialLinks() {
    const financialLinks = document.querySelectorAll('a[href="financeiro.html"]');
    
    financialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (!hasFinancialAccess()) {
                e.preventDefault();
                showFinancialAuthModal();
            }
        });
    });
}

// Exportar funções
if (typeof window !== 'undefined') {
    window.hasFinancialAccess = hasFinancialAccess;
    window.authenticateFinancialAccess = authenticateFinancialAccess;
    window.revokeFinancialAccess = revokeFinancialAccess;
    window.getFinancialUser = getFinancialUser;
    window.showFinancialAuthModal = showFinancialAuthModal;
    window.logoutFinancial = logoutFinancial;
    window.protectFinancialLinks = protectFinancialLinks;
}
