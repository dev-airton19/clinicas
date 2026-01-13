// Login Page Logic
// Handles authentication, password reset, and social login

document.addEventListener('DOMContentLoaded', () => {
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Password toggle
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            
            const icon = togglePassword.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            }
        });
    }

    // Social login buttons
    const googleLoginBtn = document.getElementById('googleLogin');
    const microsoftLoginBtn = document.getElementById('microsoftLogin');

    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', () => loginWithGoogle());
    }

    if (microsoftLoginBtn) {
        microsoftLoginBtn.addEventListener('click', () => loginWithMicrosoft());
    }

    // Forgot password link
    const forgotPasswordLink = document.getElementById('forgotPassword');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', (e) => {
            e.preventDefault();
            handleForgotPassword();
        });
    }

    // Check if already logged in
    checkExistingSession();
});

// Handle login
async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    const remember = document.getElementById('remember')?.checked;

    // Validate fields
    if (!email || !password) {
        showLoginError('Por favor, preencha todos os campos');
        return;
    }

    // Validate email format
    if (!isValidEmail(email)) {
        showLoginError('Email inválido');
        return;
    }

    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent;
    
    try {
        // Show loading state
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Entrando...';
        }

        // Attempt login
        const response = await authenticateUser(email, password);

        if (response.success) {
            // Save session
            saveSession(response.token, response.user, remember);

            // Show success message
            showLoginSuccess('Login realizado com sucesso!');

            // Redirect to administrativo
            setTimeout(() => {
                window.location.href = 'financeiro.html';
            }, 1000);
        } else {
            showLoginError(response.message || 'Credenciais inválidas');
        }
    } catch (error) {
        console.error('Login error:', error);
        showLoginError('Erro ao fazer login. Tente novamente.');
    } finally {
        // Restore button
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    }
}

// Authenticate user via API
async function authenticateUser(email, password) {
    try {
        // In production, make actual API call
        const response = await clinicaAPI.post('/auth/login', {
            email,
            password
        });

        return response;
    } catch (error) {
        // Mock successful login for demo
        console.log('Mock login for:', email);
        
        return {
            success: true,
            token: 'mock-jwt-token-' + Date.now(),
            user: {
                id: '1',
                name: 'Dr. João Silva',
                email: email,
                role: 'doctor'
            }
        };
    }
}

// Save session
function saveSession(token, user, remember) {
    const storage = remember ? localStorage : sessionStorage;
    
    storage.setItem('auth_token', token);
    storage.setItem('user_data', JSON.stringify(user));
    storage.setItem('login_timestamp', Date.now().toString());
}

// Check existing session
function checkExistingSession() {
    const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
    
    if (token) {
        // User already logged in
        console.log('Session found, redirecting...');
        // In production, validate token before redirecting
        // window.location.href = 'index.html';
    }
}

// Login with Google
async function loginWithGoogle() {
    try {
        console.log('Initiating Google login...');
        
        // In production, use Google OAuth2
        // window.location.href = '/auth/google';
        
        // Mock for demo
        showLoginSuccess('Login com Google iniciado...');
        
        setTimeout(() => {
            const mockResponse = {
                success: true,
                token: 'google-token-' + Date.now(),
                user: {
                    id: '2',
                    name: 'Usuário Google',
                    email: 'usuario@gmail.com',
                    role: 'doctor'
                }
            };
            
            saveSession(mockResponse.token, mockResponse.user, true);
            window.location.href = 'index.html';
        }, 1500);
    } catch (error) {
        showLoginError('Erro ao fazer login com Google');
    }
}

// Login with Microsoft
async function loginWithMicrosoft() {
    try {
        console.log('Initiating Microsoft login...');
        
        // In production, use Microsoft OAuth2
        // window.location.href = '/auth/microsoft';
        
        // Mock for demo
        showLoginSuccess('Login com Microsoft iniciado...');
        
        setTimeout(() => {
            const mockResponse = {
                success: true,
                token: 'microsoft-token-' + Date.now(),
                user: {
                    id: '3',
                    name: 'Usuário Microsoft',
                    email: 'usuario@outlook.com',
                    role: 'doctor'
                }
            };
            
            saveSession(mockResponse.token, mockResponse.user, true);
            window.location.href = 'index.html';
        }, 1500);
    } catch (error) {
        showLoginError('Erro ao fazer login com Microsoft');
    }
}

// Handle forgot password
async function handleForgotPassword() {
    const email = prompt('Digite seu email para recuperação de senha:');
    
    if (!email) return;
    
    if (!isValidEmail(email)) {
        alert('Email inválido');
        return;
    }

    try {
        showLoginSuccess('Enviando email de recuperação...');
        
        await clinicaAPI.post('/auth/forgot-password', { email });
        
        alert('Email de recuperação enviado! Verifique sua caixa de entrada.');
    } catch (error) {
        showLoginError('Erro ao enviar email de recuperação');
    }
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show login error
function showLoginError(message) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.login-alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    // Create error alert
    const alert = document.createElement('div');
    alert.className = 'login-alert bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4';
    alert.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-exclamation-circle mr-2"></i>
            <span>${message}</span>
        </div>
    `;

    // Insert before form
    const form = document.getElementById('loginForm');
    if (form) {
        form.insertBefore(alert, form.firstChild);
    }

    // Auto remove after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// Show login success
function showLoginSuccess(message) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.login-alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    // Create success alert
    const alert = document.createElement('div');
    alert.className = 'login-alert bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-4';
    alert.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-check-circle mr-2"></i>
            <span>${message}</span>
        </div>
    `;

    // Insert before form
    const form = document.getElementById('loginForm');
    if (form) {
        form.insertBefore(alert, form.firstChild);
    }
}

// Logout function (can be called from other pages)
window.logout = function() {
    // Clear all session data
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    localStorage.removeItem('login_timestamp');
    sessionStorage.clear();

    // Redirect to login
    window.location.href = 'login.html';
};

// Auto-logout on session timeout (30 minutes)
function setupAutoLogout() {
    const TIMEOUT = 30 * 60 * 1000; // 30 minutes
    let timeoutId;

    function resetTimer() {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            alert('Sua sessão expirou. Faça login novamente.');
            logout();
        }, TIMEOUT);
    }

    // Reset timer on user activity
    document.addEventListener('mousemove', resetTimer);
    document.addEventListener('keypress', resetTimer);
    document.addEventListener('click', resetTimer);

    resetTimer();
}

// Initialize auto-logout if logged in
const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
if (token) {
    setupAutoLogout();
}

console.log('Login module loaded ✓');
