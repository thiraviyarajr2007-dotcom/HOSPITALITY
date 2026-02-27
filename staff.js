// ========================================
// Hospital Staff Dashboard - JavaScript
// Doctors, Nurses, Reception functionality
// ========================================

// ---------- Sample Data ----------
let myPatients = [
    {
        id: 'PAT001',
        name: 'John Doe',
        age: 45,
        gender: 'Male',
        condition: 'Mild Hypertension',
        department: 'Cardiology',
        room: '302-A',
        status: 'Active',
        lastVitals: {
            bp: '120/80',
            sugar: 98,
            heartRate: 72,
            temp: 98.6,
            oxygen: 98
        }
    },
    {
        id: 'PAT002',
        name: 'Jane Smith',
        age: 32,
        gender: 'Female',
        condition: 'Migraine',
        department: 'Neurology',
        room: '405-B',
        status: 'Active',
        lastVitals: {
            bp: '118/75',
            sugar: 92,
            heartRate: 68,
            temp: 98.4,
            oxygen: 99
        }
    },
    {
        id: 'PAT003',
        name: 'Robert Johnson',
        age: 58,
        gender: 'Male',
        condition: 'Post-surgery Recovery',
        department: 'Orthopedics',
        room: '201-C',
        status: 'Critical',
        lastVitals: {
            bp: '135/88',
            sugar: 110,
            heartRate: 85,
            temp: 99.2,
            oxygen: 96
        }
    }
];

let todayAppointments = [
    { time: '09:00', patient: 'Sarah Williams', type: 'Follow-up', status: 'Completed' },
    { time: '10:30', patient: 'Michael Brown', type: 'Initial Consultation', status: 'In Progress' },
    { time: '11:45', patient: 'Emily Davis', type: 'Checkup', status: 'Pending' },
    { time: '14:00', patient: 'James Wilson', type: 'Treatment Review', status: 'Scheduled' },
    { time: '15:30', patient: 'Linda Martinez', type: 'Lab Results', status: 'Scheduled' }
];

let medicineLog = [
    { time: '08:00', patient: 'John Doe (PAT001)', medicine: 'Lisinopril', dosage: '10mg', route: 'Oral', status: 'Given' },
    { time: '09:00', patient: 'Jane Smith (PAT002)', medicine: 'Ibuprofen', dosage: '400mg', route: 'Oral', status: 'Given' },
    { time: '12:00', patient: 'John Doe (PAT001)', medicine: 'Aspirin', dosage: '75mg', route: 'Oral', status: 'Pending' },
    { time: '14:00', patient: 'Robert Johnson (PAT003)', medicine: 'Morphine', dosage: '5mg', route: 'IV', status: 'Pending' }
];

let prescriptions = [
    {
        patient: 'John Doe',
        patientId: 'PAT001',
        date: 'Dec 10, 2024',
        medicines: [
            { name: 'Lisinopril', dosage: '10mg once daily', duration: '30 days' },
            { name: 'Aspirin', dosage: '75mg once daily', duration: '30 days' }
        ]
    },
    {
        patient: 'Jane Smith',
        patientId: 'PAT002',
        date: 'Dec 12, 2024',
        medicines: [
            { name: 'Ibuprofen', dosage: '400mg as needed', duration: '7 days' }
        ]
    }
];

// ---------- Initialization ----------
document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    updateCurrentTime();
    loadPatientCards();
    loadAppointments();
    loadMedicineLog();
    loadPrescriptions();
    setInterval(updateCurrentTime, 1000);
});

// ---------- Navigation ----------
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('pageTitle');

    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();

            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            this.classList.add('active');

            const sectionId = this.getAttribute('data-section');
            const activeSection = document.getElementById(sectionId);
            if (activeSection) {
                activeSection.classList.add('active');
                const sectionName = this.querySelector('span').textContent;
                pageTitle.textContent = sectionName;
            }
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.querySelector('.sidebar');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function () {
            sidebar.classList.toggle('active');
        });
    }
}

// ---------- Time Display ----------
function updateCurrentTime() {
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        const now = new Date();
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        };
        timeElement.textContent = now.toLocaleTimeString('en-US', options);
    }
}

// ---------- Load Patient Cards ----------
function loadPatientCards() {
    const container = document.querySelector('.patients-cards-grid');
    if (!container) return;

    container.innerHTML = myPatients.map(patient => `
        <div class="patient-card" onclick="viewPatientDetails('${patient.id}')">
            <div class="patient-card-header">
                <div class="patient-avatar-sm">
                    <i class="fas fa-user"></i>
                </div>
                <div class="patient-card-info">
                    <h3>${patient.name}</h3>
                    <p>${patient.id} • ${patient.age}yrs • ${patient.gender}</p>
                </div>
            </div>
            <div class="patient-card-details">
                <div class="patient-detail-row">
                    <i class="fas fa-notes-medical"></i>
                    <span>${patient.condition}</span>
                </div>
                <div class="patient-detail-row">
                    <i class="fas fa-door-open"></i>
                    <span>Room ${patient.room}</span>
                </div>
                <div class="patient-detail-row">
                    <i class="fas fa-heartbeat"></i>
                    <span>BP: ${patient.lastVitals.bp} | HR: ${patient.lastVitals.heartRate}</span>
                </div>
            </div>
            <div class="patient-card-footer">
                <button class="btn-secondary small" onclick="event.stopPropagation(); showUpdateVitalsModal('${patient.id}')">
                    <i class="fas fa-heartbeat"></i> Vitals
                </button>
                <button class="btn-secondary small" onclick="event.stopPropagation(); showPrescribeModal('${patient.id}')">
                    <i class="fas fa-pills"></i> Prescribe
                </button>
            </div>
        </div>
    `).join('');
}

// ---------- View Patient Details ----------
function viewPatientDetails(patientId) {
    const patient = myPatients.find(p => p.id === patientId);
    if (!patient) return;

    // Switch to patient details section
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');

    navItems.forEach(nav => nav.classList.remove('active'));
    sections.forEach(section => section.classList.remove('active'));

    document.querySelector('[data-section="patient-details"]').classList.add('active');
    document.getElementById('patient-details').classList.add('active');
    document.getElementById('pageTitle').textContent = 'Patient Details';

    // Update patient details (in real app, this would be more dynamic)
    showNotification(`Viewing details for ${patient.name}`, 'info');
}

// ---------- Load Appointments ----------
function loadAppointments() {
    const container = document.getElementById('todayAppointmentsList');
    if (!container) return;

    container.innerHTML = todayAppointments.map(apt => {
        let statusClass = '';
        let statusIcon = '';

        switch (apt.status) {
            case 'Completed':
                statusClass = 'badge-status active';
                statusIcon = 'fa-check-circle';
                break;
            case 'In Progress':
                statusClass = 'medicine-status-pending';
                statusIcon = 'fa-spinner fa-pulse';
                break;
            default:
                statusClass = 'badge-status';
                statusIcon = 'fa-clock';
        }

        return `
            <div class="appointment-item">
                <div class="appointment-time">
                    <strong>${apt.time.split(':')[0]}</strong>
                    <span>${apt.time.split(':')[1]} ${parseInt(apt.time) >= 12 ? 'PM' : 'AM'}</span>
                </div>
                <div class="appointment-info">
                    <h4>${apt.patient}</h4>
                    <p><i class="fas fa-stethoscope"></i> ${apt.type}</p>
                </div>
                <div class="appointment-status">
                    <span class="${statusClass}">
                        <i class="fas ${statusIcon}"></i> ${apt.status}
                    </span>
                </div>
            </div>
        `;
    }).join('');
}

// ---------- Load Medicine Log ----------
function loadMedicineLog() {
    const tbody = document.getElementById('medicineLogTableBody');
    if (!tbody) return;

    tbody.innerHTML = medicineLog.map((med, index) => {
        const statusClass = med.status === 'Given' ? 'medicine-status-given' : 'medicine-status-pending';
        const actionBtn = med.status === 'Pending'
            ? `<button class="btn-mark-given" onclick="markMedicineGiven(${index})">
                <i class="fas fa-check"></i> Mark Given
               </button>`
            : `<span class="medicine-status-given"><i class="fas fa-check"></i> Completed</span>`;

        return `
            <tr>
                <td><strong>${med.time}</strong></td>
                <td>${med.patient}</td>
                <td>${med.medicine}</td>
                <td>${med.dosage}</td>
                <td>${med.route}</td>
                <td><span class="${statusClass}">${med.status}</span></td>
                <td>${actionBtn}</td>
            </tr>
        `;
    }).join('');
}

// ---------- Mark Medicine as Given ----------
function markMedicineGiven(index) {
    medicineLog[index].status = 'Given';
    loadMedicineLog();
    showNotification('Medicine marked as administered', 'success');
}

// ---------- Load Prescriptions ----------
function loadPrescriptions() {
    const container = document.querySelector('.prescription-grid');
    if (!container) return;

    container.innerHTML = prescriptions.map(prescription => `
        <div class="prescription-card">
            <div class="prescription-header">
                <div class="prescription-patient">
                    <h3>${prescription.patient}</h3>
                    <p class="prescription-date"><i class="fas fa-calendar"></i> ${prescription.date}</p>
                </div>
                <span class="badge-status active">Active</span>
            </div>
            <div class="prescription-medicines">
                ${prescription.medicines.map(med => `
                    <div class="medicine-item">
                        <div class="medicine-name">
                            <i class="fas fa-pills"></i> ${med.name}
                        </div>
                        <div class="medicine-dosage">
                            ${med.dosage} • ${med.duration}
                        </div>
                    </div>
                `).join('')}
            </div>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                <button class="btn-secondary small" style="flex: 1;">
                    <i class="fas fa-print"></i> Print
                </button>
                <button class="btn-secondary small" style="flex: 1;">
                    <i class="fas fa-edit"></i> Edit
                </button>
            </div>
        </div>
    `).join('');
}

// ---------- Modal Functions ----------
function showUpdateVitalsModal(patientId) {
    const modal = document.getElementById('updateVitalsModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function showPrescribeModal(patientId) {
    const modal = document.getElementById('prescribeModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function showAddTreatmentModal() {
    showNotification('Add Treatment modal - Coming soon', 'info');
}

function showScheduleModal() {
    showNotification('Schedule Appointment modal - Coming soon', 'info');
}

function showUpdateTreatmentModal() {
    showNotification('Update Treatment modal - Coming soon', 'info');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// ---------- Form Handlers ----------
function handleUpdateVitals(e) {
    e.preventDefault();

    // In real app, would send data to server
    showNotification('Vitals updated successfully!', 'success');
    closeModal('updateVitalsModal');
    e.target.reset();
}

function handlePrescribe(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(e.target);

    // In real app, would send to server
    const newPrescription = {
        patient: 'Selected Patient',
        patientId: 'PAT001',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        medicines: [{
            name: 'New Medicine',
            dosage: 'As prescribed',
            duration: '7 days'
        }]
    };

    prescriptions.unshift(newPrescription);
    loadPrescriptions();

    showNotification('Prescription created successfully!', 'success');
    closeModal('prescribeModal');
    e.target.reset();
}

// ---------- Logout Function ----------
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('userRole');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    }
}

// ---------- Notifications ----------
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ---------- Load Vitals Monitoring Cards ----------
function loadVitalsMonitoring() {
    const container = document.querySelector('.vitals-monitoring-grid');
    if (!container) return;

    container.innerHTML = myPatients.slice(0, 6).map(patient => `
        <div class="vitals-card">
            <div class="vitals-card-header">
                <div>
                    <h4>${patient.name}</h4>
                    <p style="font-size: 0.85rem; color: var(--text-muted);">${patient.id}</p>
                </div>
                <button class="btn-secondary small" onclick="showUpdateVitalsModal('${patient.id}')">
                    <i class="fas fa-edit"></i>
                </button>
            </div>
            <div class="vitals-grid" style="grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div style="text-align: center; padding: 0.75rem; background: var(--dark-700); border-radius: var(--radius-sm);">
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.25rem;">BP</div>
                    <strong style="font-size: 1.1rem;">${patient.lastVitals.bp}</strong>
                </div>
                <div style="text-align: center; padding: 0.75rem; background: var(--dark-700); border-radius: var(--radius-sm);">
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.25rem;">HR</div>
                    <strong style="font-size: 1.1rem;">${patient.lastVitals.heartRate}</strong>
                </div>
                <div style="text-align: center; padding: 0.75rem; background: var(--dark-700); border-radius: var(--radius-sm);">
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.25rem;">Sugar</div>
                    <strong style="font-size: 1.1rem;">${patient.lastVitals.sugar}</strong>
                </div>
                <div style="text-align: center; padding: 0.75rem; background: var(--dark-700); border-radius: var(--radius-sm);">
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.25rem;">Temp</div>
                    <strong style="font-size: 1.1rem;">${patient.lastVitals.temp}°F</strong>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize vitals monitoring when section is active
setTimeout(() => {
    loadVitalsMonitoring();
}, 500);

// Check authentication
if (!localStorage.getItem('userRole')) {
    window.location.href = 'login.html';
}

// Update staff name from localStorage if available
const username = localStorage.getItem('username');
if (username) {
    const staffNameElement = document.getElementById('staffName');
    if (staffNameElement) {
        staffNameElement.textContent = username;
    }
}
