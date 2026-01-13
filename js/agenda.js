// Agenda Page Logic
// Handles calendar initialization, appointment management, and drag-and-drop

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize FullCalendar
    const calendarEl = document.getElementById('calendar');
    if (calendarEl) {
        const calendar = new FullCalendar.Calendar(calendarEl, {
            locale: 'pt-br',
            initialView: 'timeGridWeek',
            headerToolbar: {
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek,timeGridDay'
            },
            buttonText: {
                today: 'Hoje',
                month: 'Mês',
                week: 'Semana',
                day: 'Dia'
            },
            slotMinTime: '07:00:00',
            slotMaxTime: '20:00:00',
            slotDuration: '00:30:00',
            allDaySlot: false,
            nowIndicator: true,
            editable: true,
            droppable: true,
            eventDurationEditable: true,
            eventStartEditable: true,
            height: 'auto',
            events: getSampleAppointments(),
            
            // Event click handler
            eventClick: function(info) {
                showAppointmentDetails(info.event);
            },
            
            // Event drop handler (drag and drop)
            eventDrop: function(info) {
                handleAppointmentMove(info);
            },
            
            // Event resize handler
            eventResize: function(info) {
                handleAppointmentResize(info);
            },
            
            // Date click handler
            dateClick: function(info) {
                openNewAppointmentModal(info.date);
            }
        });
        
        calendar.render();
    }

    // Filter Button
    const filterBtn = document.getElementById('filterBtn');
    const filterBar = document.getElementById('filterBar');
    if (filterBtn && filterBar) {
        filterBtn.addEventListener('click', () => {
            filterBar.classList.toggle('hidden');
        });
    }

    // New Appointment Modal
    const newAppointmentBtn = document.getElementById('newAppointmentBtn');
    const appointmentModal = document.getElementById('appointmentModal');
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const appointmentForm = document.getElementById('appointmentForm');

    if (newAppointmentBtn && appointmentModal) {
        newAppointmentBtn.addEventListener('click', () => {
            appointmentModal.classList.remove('hidden');
        });
    }

    if (closeModal && appointmentModal) {
        closeModal.addEventListener('click', () => {
            appointmentModal.classList.add('hidden');
        });
    }

    if (cancelBtn && appointmentModal) {
        cancelBtn.addEventListener('click', () => {
            appointmentModal.classList.add('hidden');
        });
    }

    // Form submission
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(appointmentForm);
            const data = Object.fromEntries(formData);
            
            console.log('Creating appointment:', data);
            
            // Show loading state
            const submitBtn = appointmentForm.querySelector('button[type="submit"]');
            clinicaUtils.setLoading(submitBtn, true);
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                clinicaUtils.showToast('Consulta agendada com sucesso!', 'success');
                appointmentModal.classList.add('hidden');
                appointmentForm.reset();
                
                // Refresh calendar
                if (calendar) {
                    calendar.refetchEvents();
                }
            } catch (error) {
                clinicaUtils.showToast('Erro ao agendar consulta', 'error');
            } finally {
                clinicaUtils.setLoading(submitBtn, false);
            }
        });
    }
});

// Sample appointments data
function getSampleAppointments() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    return [
        {
            id: '1',
            title: 'Maria Santos - Retorno',
            start: new Date(today.setHours(9, 0, 0)),
            end: new Date(today.setHours(9, 30, 0)),
            backgroundColor: '#10b981',
            borderColor: '#10b981',
            extendedProps: {
                patient: 'Maria Santos',
                doctor: 'Dr. João Silva',
                status: 'confirmed',
                type: 'return'
            }
        },
        {
            id: '2',
            title: 'Carlos Lima - Primeira Consulta',
            start: new Date(today.setHours(10, 30, 0)),
            end: new Date(today.setHours(11, 0, 0)),
            backgroundColor: '#f59e0b',
            borderColor: '#f59e0b',
            extendedProps: {
                patient: 'Carlos Lima',
                doctor: 'Dr. João Silva',
                status: 'pending',
                type: 'first_visit'
            }
        },
        {
            id: '3',
            title: 'Ana Costa - Telemedicina',
            start: new Date(today.setHours(14, 0, 0)),
            end: new Date(today.setHours(14, 30, 0)),
            backgroundColor: '#8b5cf6',
            borderColor: '#8b5cf6',
            extendedProps: {
                patient: 'Ana Costa',
                doctor: 'Dr. João Silva',
                status: 'confirmed',
                type: 'telemedicine'
            }
        }
    ];
}

// Show appointment details
function showAppointmentDetails(event) {
    const details = `
        Paciente: ${event.extendedProps.patient}
        Médico: ${event.extendedProps.doctor}
        Horário: ${event.start.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
        Status: ${event.extendedProps.status}
    `;
    
    console.log('Appointment details:', details);
    
    // In production, this would open a detailed modal
    if (confirm('Deseja editar ou cancelar esta consulta?')) {
        console.log('Edit appointment:', event.id);
    }
}

// Handle appointment move (drag and drop)
async function handleAppointmentMove(info) {
    console.log('Appointment moved:', {
        id: info.event.id,
        newStart: info.event.start,
        newEnd: info.event.end
    });
    
    try {
        // In production, update via API
        await clinicaAPI.put(`/appointments/${info.event.id}`, {
            start: info.event.start,
            end: info.event.end
        });
        
        clinicaUtils.showToast('Horário atualizado com sucesso!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao atualizar horário', 'error');
        info.revert();
    }
}

// Handle appointment resize
async function handleAppointmentResize(info) {
    console.log('Appointment resized:', {
        id: info.event.id,
        newEnd: info.event.end
    });
    
    try {
        await clinicaAPI.put(`/appointments/${info.event.id}`, {
            end: info.event.end
        });
        
        clinicaUtils.showToast('Duração atualizada!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao atualizar duração', 'error');
        info.revert();
    }
}

// Open new appointment modal with pre-filled date
function openNewAppointmentModal(date) {
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        // Pre-fill date and time
        const dateInput = modal.querySelector('input[type="date"]');
        const timeInput = modal.querySelector('input[type="time"]');
        
        if (dateInput) {
            dateInput.value = date.toISOString().split('T')[0];
        }
        
        if (timeInput) {
            timeInput.value = date.toTimeString().slice(0, 5);
        }
        
        modal.classList.remove('hidden');
    }
}

// Send WhatsApp reminder
async function sendWhatsAppReminder(appointmentId) {
    try {
        await clinicaAPI.post(`/appointments/${appointmentId}/send-reminder`, {});
        clinicaUtils.showToast('Lembrete enviado via WhatsApp!', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao enviar lembrete', 'error');
    }
}

console.log('Agenda module loaded ✓');
