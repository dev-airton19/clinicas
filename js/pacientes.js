// Pacientes Page Logic
// Handles patient list, search, and details display

document.addEventListener('DOMContentLoaded', () => {
    
    // Patient Modal
    const newPatientBtn = document.getElementById('newPatientBtn');
    const patientModal = document.getElementById('patientModal');
    const closePatientModal = document.getElementById('closePatientModal');
    const cancelPatientBtn = document.getElementById('cancelPatientBtn');
    const patientForm = document.getElementById('patientForm');

    if (newPatientBtn && patientModal) {
        newPatientBtn.addEventListener('click', () => {
            patientModal.classList.remove('hidden');
        });
    }

    if (closePatientModal && patientModal) {
        closePatientModal.addEventListener('click', () => {
            patientModal.classList.add('hidden');
        });
    }

    if (cancelPatientBtn && patientModal) {
        cancelPatientBtn.addEventListener('click', () => {
            patientModal.classList.add('hidden');
        });
    }

    // Patient form submission
    if (patientForm) {
        patientForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(patientForm);
            const data = Object.fromEntries(formData);
            
            console.log('Creating patient:', data);
            
            const submitBtn = patientForm.querySelector('button[type="submit"]');
            clinicaUtils.setLoading(submitBtn, true);
            
            try {
                await clinicaAPI.post('/patients', data);
                
                clinicaUtils.showToast('Paciente cadastrado com sucesso!', 'success');
                patientModal.classList.add('hidden');
                patientForm.reset();
                
                // Refresh patient list
                loadPatients();
            } catch (error) {
                clinicaUtils.showToast('Erro ao cadastrar paciente', 'error');
            } finally {
                clinicaUtils.setLoading(submitBtn, false);
            }
        });
    }

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchPatients(e.target.value);
            }, 500);
        });
    }

    // Patient row click - show details
    const patientRows = document.querySelectorAll('.patient-row');
    patientRows.forEach(row => {
        row.addEventListener('click', function() {
            const patientId = this.dataset.patientId;
            showPatientDetails(patientId);
        });
    });

    // Load initial patient data
    loadPatients();
});

// Load patients from API
async function loadPatients(filters = {}) {
    try {
        const patients = await clinicaAPI.get('/patients', filters);
        displayPatients(patients);
    } catch (error) {
        console.error('Error loading patients:', error);
        clinicaUtils.showToast('Erro ao carregar pacientes', 'error');
    }
}

// Display patients in table
function displayPatients(patients) {
    const tableBody = document.getElementById('patientsTableBody');
    if (!tableBody) return;

    // In production, this would dynamically populate the table
    console.log('Displaying patients:', patients);
}

// Search patients
async function searchPatients(query) {
    if (!query.trim()) {
        loadPatients();
        return;
    }

    console.log('Searching patients:', query);
    
    try {
        const results = await clinicaAPI.get(`/patients/search?q=${query}`);
        displayPatients(results);
    } catch (error) {
        clinicaUtils.showToast('Erro na busca', 'error');
    }
}

// Show patient details in sidebar
function showPatientDetails(patientId) {
    console.log('Showing details for patient:', patientId);
    
    // Sample patient data
    const patients = {
        '1': {
            name: 'Maria Santos',
            age: '48 anos, Feminino',
            phone: '(11) 98765-4321',
            email: 'maria@email.com',
            lastVisit: '15 de Dezembro de 2025',
            avatar: 'https://ui-avatars.com/api/?name=Maria+Santos&background=E0E7FF&color=4F46E5'
        },
        '2': {
            name: 'Carlos Lima',
            age: '35 anos, Masculino',
            phone: '(11) 97654-3210',
            email: 'carlos@email.com',
            lastVisit: '20 de Dezembro de 2025',
            avatar: 'https://ui-avatars.com/api/?name=Carlos+Lima&background=DBEAFE&color=1E40AF'
        },
        '3': {
            name: 'Ana Costa',
            age: '52 anos, Feminino',
            phone: '(11) 96543-2109',
            email: 'ana@email.com',
            lastVisit: '28 de Dezembro de 2025',
            avatar: 'https://ui-avatars.com/api/?name=Ana+Costa&background=FCE7F3&color=BE185D'
        }
    };

    const patient = patients[patientId];
    if (!patient) return;

    // Update details panel
    const detailsPanel = document.getElementById('selectedPatientDetails');
    if (detailsPanel) {
        detailsPanel.classList.remove('hidden');
        
        document.getElementById('detailAvatar').src = patient.avatar;
        document.getElementById('detailName').textContent = patient.name;
        document.getElementById('detailAge').textContent = patient.age;
        document.getElementById('detailPhone').textContent = patient.phone;
        document.getElementById('detailEmail').textContent = patient.email;
        document.getElementById('detailLastVisit').textContent = `Última consulta: ${patient.lastVisit}`;
    }
}

// Export patient list
async function exportPatients(format = 'csv') {
    try {
        console.log('Exporting patients as:', format);
        clinicaUtils.showToast('Exportando lista de pacientes...', 'info');
        
        // In production, this would download a file
        await clinicaAPI.get(`/patients/export?format=${format}`);
        
        clinicaUtils.showToast('Lista exportada com sucesso!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao exportar lista', 'error');
    }
}

// Delete patient
async function deletePatient(patientId) {
    if (!await clinicaUtils.confirm('Tem certeza que deseja excluir este paciente?')) {
        return;
    }

    try {
        await clinicaAPI.delete(`/patients/${patientId}`);
        clinicaUtils.showToast('Paciente excluído com sucesso', 'success');
        loadPatients();
    } catch (error) {
        clinicaUtils.showToast('Erro ao excluir paciente', 'error');
    }
}

// Format CPF
function formatCPF(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2')
        .replace(/(-\d{2})\d+?$/, '$1');
}

// Format phone
function formatPhone(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
}

// Apply input masks
document.querySelectorAll('input[placeholder*="CPF"]').forEach(input => {
    input.addEventListener('input', (e) => {
        e.target.value = formatCPF(e.target.value);
    });
});

document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', (e) => {
        e.target.value = formatPhone(e.target.value);
    });
});

console.log('Pacientes module loaded ✓');
