// Configurações Page Logic
// Handles settings, profile updates, and preferences

document.addEventListener('DOMContentLoaded', () => {
    
    // Profile photo upload
    const photoInput = document.getElementById('photoInput');
    const uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
    
    if (uploadPhotoBtn && photoInput) {
        uploadPhotoBtn.addEventListener('click', () => {
            photoInput.click();
        });
    }
    
    if (photoInput) {
        photoInput.addEventListener('change', handlePhotoUpload);
    }

    // Save buttons for each section
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    const saveClinicBtn = document.getElementById('saveClinicBtn');
    const saveNotificationsBtn = document.getElementById('saveNotificationsBtn');
    const saveSecurityBtn = document.getElementById('saveSecurityBtn');

    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', () => saveProfile());
    }

    if (saveClinicBtn) {
        saveClinicBtn.addEventListener('click', () => saveClinicData());
    }

    if (saveNotificationsBtn) {
        saveNotificationsBtn.addEventListener('click', () => saveNotifications());
    }

    if (saveSecurityBtn) {
        saveSecurityBtn.addEventListener('click', () => saveSecurity());
    }

    // Toggle switches
    const toggles = document.querySelectorAll('.toggle-switch');
    toggles.forEach(toggle => {
        toggle.addEventListener('change', handleToggleChange);
    });

    // Delete account button
    const deleteAccountBtn = document.getElementById('deleteAccountBtn');
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', handleDeleteAccount);
    }

    // Export data button
    const exportDataBtn = document.getElementById('exportDataBtn');
    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', exportUserData);
    }

    // Load current settings
    loadUserSettings();
});

// Handle photo upload
async function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
        clinicaUtils.showToast('Por favor, selecione uma imagem', 'error');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        clinicaUtils.showToast('Imagem muito grande. Máximo 5MB', 'error');
        return;
    }

    try {
        clinicaUtils.showToast('Enviando foto...', 'info');

        // Create FormData
        const formData = new FormData();
        formData.append('photo', file);

        // Upload photo
        const result = await clinicaAPI.post('/users/photo', formData);

        // Update preview
        const preview = document.getElementById('photoPreview');
        if (preview) {
            preview.src = URL.createObjectURL(file);
        }

        clinicaUtils.showToast('Foto atualizada com sucesso!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao enviar foto', 'error');
    }
}

// Save profile
async function saveProfile() {
    try {
        const data = {
            name: document.getElementById('userName')?.value,
            email: document.getElementById('userEmail')?.value,
            phone: document.getElementById('userPhone')?.value,
            specialty: document.getElementById('userSpecialty')?.value,
            crm: document.getElementById('userCRM')?.value
        };

        // Validate required fields
        if (!data.name || !data.email) {
            clinicaUtils.showToast('Preencha os campos obrigatórios', 'warning');
            return;
        }

        clinicaUtils.showToast('Salvando perfil...', 'info');

        await clinicaAPI.put('/users/profile', data);

        clinicaUtils.showToast('Perfil atualizado com sucesso!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao salvar perfil', 'error');
    }
}

// Save clinic data
async function saveClinicData() {
    try {
        const data = {
            name: document.getElementById('clinicName')?.value,
            cnpj: document.getElementById('clinicCNPJ')?.value,
            phone: document.getElementById('clinicPhone')?.value,
            email: document.getElementById('clinicEmail')?.value,
            address: document.getElementById('clinicAddress')?.value,
            city: document.getElementById('clinicCity')?.value,
            state: document.getElementById('clinicState')?.value,
            zipCode: document.getElementById('clinicZipCode')?.value
        };

        clinicaUtils.showToast('Salvando dados da clínica...', 'info');

        await clinicaAPI.put('/clinics/data', data);

        clinicaUtils.showToast('Dados da clínica atualizados!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao salvar dados da clínica', 'error');
    }
}

// Save notifications preferences
async function saveNotifications() {
    try {
        const data = {
            emailNotifications: document.getElementById('emailNotifications')?.checked,
            smsNotifications: document.getElementById('smsNotifications')?.checked,
            whatsappNotifications: document.getElementById('whatsappNotifications')?.checked,
            pushNotifications: document.getElementById('pushNotifications')?.checked,
            appointmentReminders: document.getElementById('appointmentReminders')?.checked,
            paymentAlerts: document.getElementById('paymentAlerts')?.checked,
            systemUpdates: document.getElementById('systemUpdates')?.checked
        };

        clinicaUtils.showToast('Salvando preferências...', 'info');

        await clinicaAPI.put('/users/notifications', data);

        clinicaUtils.showToast('Preferências atualizadas!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao salvar preferências', 'error');
    }
}

// Save security settings
async function saveSecurity() {
    try {
        const currentPassword = document.getElementById('currentPassword')?.value;
        const newPassword = document.getElementById('newPassword')?.value;
        const confirmPassword = document.getElementById('confirmPassword')?.value;

        // Validate passwords
        if (newPassword && newPassword !== confirmPassword) {
            clinicaUtils.showToast('As senhas não coincidem', 'error');
            return;
        }

        if (newPassword && newPassword.length < 8) {
            clinicaUtils.showToast('A senha deve ter no mínimo 8 caracteres', 'error');
            return;
        }

        const data = {
            currentPassword,
            newPassword,
            twoFactorEnabled: document.getElementById('twoFactorAuth')?.checked,
            sessionTimeout: document.getElementById('sessionTimeout')?.value
        };

        clinicaUtils.showToast('Atualizando segurança...', 'info');

        await clinicaAPI.put('/users/security', data);

        // Clear password fields
        if (currentPassword) document.getElementById('currentPassword').value = '';
        if (newPassword) document.getElementById('newPassword').value = '';
        if (confirmPassword) document.getElementById('confirmPassword').value = '';

        clinicaUtils.showToast('Configurações de segurança atualizadas!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao atualizar segurança', 'error');
    }
}

// Handle toggle change
function handleToggleChange(event) {
    const toggle = event.target;
    const label = toggle.closest('label')?.querySelector('span')?.textContent;
    
    console.log(`Toggle changed: ${label} = ${toggle.checked}`);
}

// Load user settings
async function loadUserSettings() {
    try {
        const settings = await clinicaAPI.get('/users/settings');
        populateSettings(settings);
    } catch (error) {
        console.error('Error loading settings:', error);
    }
}

// Populate settings form
function populateSettings(settings) {
    console.log('Loading settings:', settings);
    
    // Mock settings - in production, populate from API response
    // document.getElementById('userName').value = settings.name || '';
    // document.getElementById('userEmail').value = settings.email || '';
    // etc.
}

// Export user data
async function exportUserData() {
    if (!await clinicaUtils.confirm('Deseja exportar todos os seus dados?')) {
        return;
    }

    try {
        clinicaUtils.showToast('Preparando exportação...', 'info');

        const data = await clinicaAPI.get('/users/export');

        // Create and download file
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `clinicasaas-data-${new Date().getTime()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        clinicaUtils.showToast('Dados exportados com sucesso!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao exportar dados', 'error');
    }
}

// Handle delete account
async function handleDeleteAccount() {
    const confirmed = await clinicaUtils.confirm(
        'ATENÇÃO: Esta ação é irreversível!\n\nTodos os seus dados serão permanentemente excluídos.\n\nDeseja realmente excluir sua conta?'
    );

    if (!confirmed) return;

    // Second confirmation
    const password = prompt('Digite sua senha para confirmar:');
    if (!password) return;

    try {
        clinicaUtils.showToast('Processando exclusão...', 'info');

        await clinicaAPI.delete('/users/account', { password });

        clinicaUtils.showToast('Conta excluída. Redirecionando...', 'info');

        // Redirect to login after 2 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    } catch (error) {
        clinicaUtils.showToast('Erro ao excluir conta', 'error');
    }
}

// Change language
function changeLanguage(lang) {
    console.log('Changing language to:', lang);
    
    clinicaAPI.put('/users/preferences', { language: lang });
    clinicaUtils.showToast(`Idioma alterado para ${lang}`, 'success');
}

// Change theme
function changeTheme(theme) {
    console.log('Changing theme to:', theme);
    
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(`theme-${theme}`);
    
    clinicaAPI.put('/users/preferences', { theme });
    clinicaUtils.showToast(`Tema ${theme} ativado`, 'success');
}

// Enable/disable two-factor authentication
async function toggleTwoFactor(enabled) {
    try {
        if (enabled) {
            clinicaUtils.showToast('Configurando autenticação de dois fatores...', 'info');
            
            const qrCode = await clinicaAPI.post('/auth/2fa/enable');
            
            // Show QR code modal
            showQRCodeModal(qrCode);
        } else {
            await clinicaAPI.post('/auth/2fa/disable');
            clinicaUtils.showToast('Autenticação de dois fatores desativada', 'info');
        }
    } catch (error) {
        clinicaUtils.showToast('Erro ao configurar 2FA', 'error');
    }
}

// Show QR code modal
function showQRCodeModal(qrCode) {
    console.log('Show QR code:', qrCode);
    // In production, display modal with QR code
}

// Clear cache
async function clearCache() {
    if (!await clinicaUtils.confirm('Deseja limpar o cache do aplicativo?')) {
        return;
    }

    try {
        // Clear localStorage
        const keysToKeep = ['auth_token', 'user_id'];
        Object.keys(localStorage).forEach(key => {
            if (!keysToKeep.includes(key)) {
                localStorage.removeItem(key);
            }
        });

        // Clear sessionStorage
        sessionStorage.clear();

        clinicaUtils.showToast('Cache limpo com sucesso!', 'success');

        // Reload page
        setTimeout(() => {
            window.location.reload();
        }, 1500);
    } catch (error) {
        clinicaUtils.showToast('Erro ao limpar cache', 'error');
    }
}

console.log('Configurações module loaded ✓');
