// Prontuário Page Logic
// Handles medical records, consultations, and patient history

document.addEventListener('DOMContentLoaded', () => {
    
    // New Record Modal
    const newRecordBtn = document.getElementById('newRecordBtn');
    const recordModal = document.getElementById('recordModal');
    const closeRecordModal = document.getElementById('closeRecordModal');
    const cancelRecordBtn = document.getElementById('cancelRecordBtn');
    const recordForm = document.getElementById('recordForm');

    if (newRecordBtn && recordModal) {
        newRecordBtn.addEventListener('click', () => {
            recordModal.classList.remove('hidden');
        });
    }

    if (closeRecordModal && recordModal) {
        closeRecordModal.addEventListener('click', () => {
            recordModal.classList.add('hidden');
        });
    }

    if (cancelRecordBtn && recordModal) {
        cancelRecordBtn.addEventListener('click', () => {
            recordModal.classList.add('hidden');
        });
    }

    // Record form submission
    if (recordForm) {
        recordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(recordForm);
            const data = Object.fromEntries(formData);
            
            console.log('Creating medical record:', data);
            
            const submitBtn = recordForm.querySelector('button[type="submit"]');
            clinicaUtils.setLoading(submitBtn, true);
            
            try {
                await clinicaAPI.post('/medical-records', data);
                
                clinicaUtils.showToast('Prontuário salvo com sucesso!', 'success');
                recordModal.classList.add('hidden');
                recordForm.reset();
                
                // Refresh timeline
                loadMedicalRecords();
            } catch (error) {
                clinicaUtils.showToast('Erro ao salvar prontuário', 'error');
            } finally {
                clinicaUtils.setLoading(submitBtn, false);
            }
        });
    }

    // Print record
    const printBtn = document.getElementById('printRecordBtn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            printMedicalRecord();
        });
    }

    // Export record
    const exportBtn = document.getElementById('exportRecordBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            exportMedicalRecord();
        });
    }

    // File upload handling
    const attachmentInput = document.getElementById('attachmentInput');
    if (attachmentInput) {
        attachmentInput.addEventListener('change', handleFileUpload);
    }

    // Load initial data
    loadPatientInfo();
    loadMedicalRecords();
    loadAllergies();
});

// Load patient information
async function loadPatientInfo() {
    try {
        // Get patient ID from URL or localStorage
        const patientId = new URLSearchParams(window.location.search).get('patient') || '1';
        
        const patient = await clinicaAPI.get(`/patients/${patientId}`);
        displayPatientInfo(patient);
    } catch (error) {
        console.error('Error loading patient:', error);
    }
}

// Display patient information
function displayPatientInfo(patient) {
    // Mock patient data
    const mockPatient = {
        name: 'Maria Santos',
        age: 48,
        gender: 'Feminino',
        bloodType: 'O+',
        cpf: '123.456.789-00',
        phone: '(11) 98765-4321',
        email: 'maria@email.com',
        address: 'Rua das Flores, 123 - São Paulo, SP'
    };

    console.log('Patient loaded:', patient || mockPatient);
}

// Load medical records timeline
async function loadMedicalRecords() {
    try {
        const records = await clinicaAPI.get('/medical-records');
        displayMedicalRecords(records);
    } catch (error) {
        console.error('Error loading medical records:', error);
    }
}

// Display medical records in timeline
function displayMedicalRecords(records) {
    console.log('Displaying medical records:', records);
    
    // Mock records already exist in HTML
    // In production, this would dynamically populate the timeline
}

// Load patient allergies
async function loadAllergies() {
    try {
        const allergies = await clinicaAPI.get('/patients/allergies');
        displayAllergies(allergies);
    } catch (error) {
        console.error('Error loading allergies:', error);
    }
}

// Display allergies
function displayAllergies(allergies) {
    const mockAllergies = ['Dipirona', 'Penicilina'];
    console.log('Patient allergies:', allergies || mockAllergies);
}

// Handle file upload
async function handleFileUpload(event) {
    const files = event.target.files;
    if (!files.length) return;

    const formData = new FormData();
    Array.from(files).forEach(file => {
        formData.append('files', file);
    });

    try {
        clinicaUtils.showToast('Fazendo upload do arquivo...', 'info');
        
        const result = await clinicaAPI.post('/medical-records/attachments', formData);
        
        clinicaUtils.showToast('Arquivo enviado com sucesso!', 'success');
        console.log('Upload result:', result);
        
        // Refresh attachments list
        loadAttachments();
    } catch (error) {
        clinicaUtils.showToast('Erro ao enviar arquivo', 'error');
    }
}

// Load attachments
async function loadAttachments() {
    try {
        const attachments = await clinicaAPI.get('/medical-records/attachments');
        displayAttachments(attachments);
    } catch (error) {
        console.error('Error loading attachments:', error);
    }
}

// Display attachments
function displayAttachments(attachments) {
    console.log('Attachments:', attachments);
    // Update UI with attachments list
}

// Print medical record
function printMedicalRecord() {
    clinicaUtils.showToast('Preparando impressão...', 'info');
    
    // Hide non-printable elements
    const sidebar = document.getElementById('sidebar');
    const header = document.querySelector('header');
    
    if (sidebar) sidebar.style.display = 'none';
    if (header) header.style.display = 'none';
    
    // Print
    window.print();
    
    // Restore elements
    if (sidebar) sidebar.style.display = '';
    if (header) header.style.display = '';
}

// Export medical record
async function exportMedicalRecord(format = 'pdf') {
    try {
        clinicaUtils.showToast('Gerando documento...', 'info');
        
        const patientId = new URLSearchParams(window.location.search).get('patient') || '1';
        await clinicaAPI.get(`/medical-records/export?patient=${patientId}&format=${format}`);
        
        clinicaUtils.showToast('Prontuário exportado com sucesso!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao exportar prontuário', 'error');
    }
}

// Save consultation
async function saveConsultation(data) {
    try {
        const result = await clinicaAPI.post('/consultations', data);
        
        clinicaUtils.showToast('Consulta registrada com sucesso!', 'success');
        loadMedicalRecords();
        
        return result;
    } catch (error) {
        clinicaUtils.showToast('Erro ao salvar consulta', 'error');
        throw error;
    }
}

// Generate prescription
async function generatePrescription(consultationId, medications) {
    try {
        const result = await clinicaAPI.post('/prescriptions', {
            consultationId,
            medications
        });
        
        clinicaUtils.showToast('Receita gerada com sucesso!', 'success');
        return result;
    } catch (error) {
        clinicaUtils.showToast('Erro ao gerar receita', 'error');
        throw error;
    }
}

// Request exam
async function requestExam(consultationId, examData) {
    try {
        const result = await clinicaAPI.post('/exam-requests', {
            consultationId,
            ...examData
        });
        
        clinicaUtils.showToast('Exame solicitado com sucesso!', 'success');
        return result;
    } catch (error) {
        clinicaUtils.showToast('Erro ao solicitar exame', 'error');
        throw error;
    }
}

// Calculate BMI
function calculateBMI(weight, height) {
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    let classification = '';
    if (bmi < 18.5) classification = 'Abaixo do peso';
    else if (bmi < 25) classification = 'Peso normal';
    else if (bmi < 30) classification = 'Sobrepeso';
    else if (bmi < 35) classification = 'Obesidade grau I';
    else if (bmi < 40) classification = 'Obesidade grau II';
    else classification = 'Obesidade grau III';
    
    return {
        value: bmi.toFixed(1),
        classification
    };
}

// Validate vital signs
function validateVitalSigns(vitalSigns) {
    const warnings = [];
    
    // Blood pressure
    if (vitalSigns.systolic > 140 || vitalSigns.diastolic > 90) {
        warnings.push('Pressão arterial elevada');
    }
    
    // Heart rate
    if (vitalSigns.heartRate < 60 || vitalSigns.heartRate > 100) {
        warnings.push('Frequência cardíaca anormal');
    }
    
    // Temperature
    if (vitalSigns.temperature > 37.5) {
        warnings.push('Temperatura elevada');
    }
    
    // SpO2
    if (vitalSigns.spo2 < 95) {
        warnings.push('Saturação de oxigênio baixa');
    }
    
    return warnings;
}

console.log('Prontuário module loaded ✓');
