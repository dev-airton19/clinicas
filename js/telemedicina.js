// Telemedicina Page Logic
// Handles video calls, consultations, and real-time communication

let localStream = null;
let remoteStream = null;
let peerConnection = null;
let isCallActive = false;
let isMuted = false;
let isVideoOff = false;
let isScreenSharing = false;

document.addEventListener('DOMContentLoaded', () => {
    
    // Start Call Button
    const startCallBtn = document.getElementById('startCallBtn');
    if (startCallBtn) {
        startCallBtn.addEventListener('click', () => {
            startVideoCall();
        });
    }

    // Call control buttons
    const muteBtn = document.getElementById('muteBtn');
    const videoBtn = document.getElementById('videoBtn');
    const screenShareBtn = document.getElementById('screenShareBtn');
    const endCallBtn = document.getElementById('endCallBtn');

    if (muteBtn) {
        muteBtn.addEventListener('click', toggleMute);
    }

    if (videoBtn) {
        videoBtn.addEventListener('click', toggleVideo);
    }

    if (screenShareBtn) {
        screenShareBtn.addEventListener('click', toggleScreenShare);
    }

    if (endCallBtn) {
        endCallBtn.addEventListener('click', endCall);
    }

    // Load upcoming consultations
    loadUpcomingConsultations();
    
    // Load call history
    loadCallHistory();
});

// Start video call
async function startVideoCall() {
    try {
        clinicaUtils.showToast('Iniciando videochamada...', 'info');
        
        // Request permissions for camera and microphone
        localStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });
        
        // Display local video
        const localVideo = document.getElementById('localVideo');
        if (localVideo) {
            localVideo.srcObject = localStream;
        }
        
        // Update UI
        isCallActive = true;
        updateCallControls();
        
        clinicaUtils.showToast('Chamada iniciada!', 'success');
        
        // In production, establish WebRTC connection with backend
        // connectToPeer();
        
    } catch (error) {
        console.error('Error starting call:', error);
        clinicaUtils.showToast('Erro ao acessar câmera/microfone', 'error');
    }
}

// Toggle mute
function toggleMute() {
    if (!localStream) return;
    
    isMuted = !isMuted;
    localStream.getAudioTracks().forEach(track => {
        track.enabled = !isMuted;
    });
    
    const muteBtn = document.getElementById('muteBtn');
    const muteIcon = muteBtn?.querySelector('i');
    
    if (isMuted) {
        muteBtn?.classList.add('bg-red-500');
        muteBtn?.classList.remove('bg-gray-700');
        if (muteIcon) muteIcon.className = 'fas fa-microphone-slash';
        clinicaUtils.showToast('Microfone desativado', 'warning');
    } else {
        muteBtn?.classList.remove('bg-red-500');
        muteBtn?.classList.add('bg-gray-700');
        if (muteIcon) muteIcon.className = 'fas fa-microphone';
        clinicaUtils.showToast('Microfone ativado', 'success');
    }
}

// Toggle video
function toggleVideo() {
    if (!localStream) return;
    
    isVideoOff = !isVideoOff;
    localStream.getVideoTracks().forEach(track => {
        track.enabled = !isVideoOff;
    });
    
    const videoBtn = document.getElementById('videoBtn');
    const videoIcon = videoBtn?.querySelector('i');
    
    if (isVideoOff) {
        videoBtn?.classList.add('bg-red-500');
        videoBtn?.classList.remove('bg-gray-700');
        if (videoIcon) videoIcon.className = 'fas fa-video-slash';
        clinicaUtils.showToast('Câmera desativada', 'warning');
    } else {
        videoBtn?.classList.remove('bg-red-500');
        videoBtn?.classList.add('bg-gray-700');
        if (videoIcon) videoIcon.className = 'fas fa-video';
        clinicaUtils.showToast('Câmera ativada', 'success');
    }
}

// Toggle screen share
async function toggleScreenShare() {
    if (!isCallActive) {
        clinicaUtils.showToast('Inicie uma chamada primeiro', 'warning');
        return;
    }
    
    try {
        if (!isScreenSharing) {
            // Start screen sharing
            const screenStream = await navigator.mediaDevices.getDisplayMedia({
                video: true,
                audio: false
            });
            
            const screenTrack = screenStream.getVideoTracks()[0];
            
            // Replace video track with screen track
            const sender = peerConnection?.getSenders().find(s => s.track?.kind === 'video');
            if (sender) {
                sender.replaceTrack(screenTrack);
            }
            
            // Update local video
            const localVideo = document.getElementById('localVideo');
            if (localVideo) {
                localVideo.srcObject = screenStream;
            }
            
            isScreenSharing = true;
            
            const screenBtn = document.getElementById('screenShareBtn');
            screenBtn?.classList.add('bg-blue-500');
            
            clinicaUtils.showToast('Compartilhamento de tela iniciado', 'success');
            
            // Handle screen share stop
            screenTrack.onended = () => {
                stopScreenShare();
            };
            
        } else {
            stopScreenShare();
        }
    } catch (error) {
        console.error('Error sharing screen:', error);
        clinicaUtils.showToast('Erro ao compartilhar tela', 'error');
    }
}

// Stop screen share
function stopScreenShare() {
    if (!localStream) return;
    
    const videoTrack = localStream.getVideoTracks()[0];
    const sender = peerConnection?.getSenders().find(s => s.track?.kind === 'video');
    
    if (sender && videoTrack) {
        sender.replaceTrack(videoTrack);
    }
    
    const localVideo = document.getElementById('localVideo');
    if (localVideo) {
        localVideo.srcObject = localStream;
    }
    
    isScreenSharing = false;
    
    const screenBtn = document.getElementById('screenShareBtn');
    screenBtn?.classList.remove('bg-blue-500');
    
    clinicaUtils.showToast('Compartilhamento de tela encerrado', 'info');
}

// End call
function endCall() {
    if (!isCallActive) return;
    
    // Stop all tracks
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
    }
    
    if (remoteStream) {
        remoteStream.getTracks().forEach(track => track.stop());
        remoteStream = null;
    }
    
    // Close peer connection
    if (peerConnection) {
        peerConnection.close();
        peerConnection = null;
    }
    
    // Clear video elements
    const localVideo = document.getElementById('localVideo');
    const remoteVideo = document.getElementById('remoteVideo');
    
    if (localVideo) localVideo.srcObject = null;
    if (remoteVideo) remoteVideo.srcObject = null;
    
    // Reset state
    isCallActive = false;
    isMuted = false;
    isVideoOff = false;
    isScreenSharing = false;
    
    updateCallControls();
    
    clinicaUtils.showToast('Chamada encerrada', 'info');
    
    // Save call record
    saveCallRecord();
}

// Update call controls UI
function updateCallControls() {
    const controls = document.getElementById('callControls');
    const startBtn = document.getElementById('startCallBtn');
    
    if (isCallActive) {
        controls?.classList.remove('hidden');
        startBtn?.classList.add('hidden');
    } else {
        controls?.classList.add('hidden');
        startBtn?.classList.remove('hidden');
    }
}

// Load upcoming consultations
async function loadUpcomingConsultations() {
    try {
        const consultations = await clinicaAPI.get('/telemedicine/upcoming');
        displayUpcomingConsultations(consultations);
    } catch (error) {
        console.error('Error loading consultations:', error);
    }
}

// Display upcoming consultations
function displayUpcomingConsultations(consultations) {
    console.log('Upcoming consultations:', consultations);
    // Mock data already exists in HTML
}

// Load call history
async function loadCallHistory() {
    try {
        const history = await clinicaAPI.get('/telemedicine/history');
        displayCallHistory(history);
    } catch (error) {
        console.error('Error loading call history:', error);
    }
}

// Display call history
function displayCallHistory(history) {
    console.log('Call history:', history);
    // Mock data already exists in HTML
}

// Save call record
async function saveCallRecord() {
    try {
        const record = {
            duration: calculateCallDuration(),
            timestamp: new Date().toISOString(),
            participants: ['Dr. João Silva', 'Maria Santos']
        };
        
        await clinicaAPI.post('/telemedicine/records', record);
        console.log('Call record saved:', record);
    } catch (error) {
        console.error('Error saving call record:', error);
    }
}

// Calculate call duration
function calculateCallDuration() {
    // In production, track actual call duration
    return '15:30';
}

// Test connection
async function testConnection() {
    try {
        clinicaUtils.showToast('Testando conexão...', 'info');
        
        const result = await clinicaAPI.get('/telemedicine/test');
        
        clinicaUtils.showToast('Conexão OK! Latência: ' + (result.latency || '45ms'), 'success');
    } catch (error) {
        clinicaUtils.showToast('Problema na conexão', 'error');
    }
}

// Send chat message during call
function sendChatMessage(message) {
    if (!isCallActive) return;
    
    console.log('Sending message:', message);
    
    // In production, send via WebSocket or data channel
    clinicaAPI.post('/telemedicine/messages', { message });
}

// Record call (for medical purposes)
async function recordCall() {
    try {
        clinicaUtils.showToast('Iniciando gravação...', 'info');
        
        // In production, implement server-side recording
        await clinicaAPI.post('/telemedicine/record/start');
        
        clinicaUtils.showToast('Gravação iniciada', 'success');
    } catch (error) {
        clinicaUtils.showToast('Erro ao iniciar gravação', 'error');
    }
}

console.log('Telemedicina module loaded ✓');
