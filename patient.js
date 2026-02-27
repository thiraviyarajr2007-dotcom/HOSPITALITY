// ========================================
// Patient Dashboard - JavaScript
// Medicine Reminders & Health Portal
// ========================================

// ---------- Sample Patient Data ----------
let medicineSchedule = [
    { time: '08:00', name: 'Lisinopril', dosage: '10mg', instruction: 'Take with water after breakfast', taken: true },
    { time: '12:00', name: 'Aspirin', dosage: '75mg', instruction: 'Take after lunch', taken: false },
    { time: '14:00', name: 'Vitamin D', dosage: '1000 IU', instruction: 'Take with food', taken: false },
    { time: '20:00', name: 'Lisinopril', dosage: '10mg', instruction: 'Take with water after dinner', taken: false }
];

let appointments = [
    {
        date: '18',
        month: 'December',
        year: '2024',
        doctor: 'Dr. Sarah Johnson',
        department: 'Cardiology',
        time: '10:30 AM',
        hospital: 'City General Hospital'
    },
    {
        date: '22',
        month: 'December',
        year: '2024',
        doctor: 'Dr. Michael Chen',
        department: 'General Checkup',
        time: '02:00 PM',
        hospital: 'St. Mary Medical Center'
    }
];

let prescriptions = [
    {
        date: 'Dec 10, 2024',
        doctor: 'Dr. Sarah Johnson',
        medicines: [
            { name: 'Lisinopril', dosage: '10mg', frequency: 'Twice daily', duration: '30 days' },
            { name: 'Aspirin', dosage: '75mg', frequency: 'Once daily', duration: '30 days' }
        ]
    }
];

let treatmentHistory = [
    {
        date: 'Dec 10, 2024',
        title: 'Hypertension Management',
        description: 'Started medication for mild hypertension. Blood pressure monitoring required.',
        doctor: 'Dr. Sarah Johnson'
    },
    {
        date: 'Nov 15, 2024',
        title: 'Annual Checkup',
        description: 'Complete physical examination. All vital signs normal.',
        doctor: 'Dr. Michael Chen'
    }
];

let notifications = [
    {
        title: 'Appointment Reminder',
        message: 'You have an appointment with Dr. Sarah Johnson on Dec 18 at 10:30 AM',
        time: '2 hours ago',
        type: 'appointment'
    },
    {
        title: 'Medicine Reminder',
        message: 'Don\'t forget to take your evening medicine at 8:00 PM',
        time: '5 hours ago',
        type: 'medicine'
    },
    {
        title: 'Lab Results Ready',
        message: 'Your blood test results are now available. Please check with your doctor.',
        time: '1 day ago',
        type: 'report'
    }
];

let reminderSoundEnabled = true;

// ---------- Initialization ----------
document.addEventListener('DOMContentLoaded', function () {
    checkAuthentication();
    loadPatientInfo();
    loadMedicineTimeline();
    loadAppointments();
    loadPrescriptions();
    loadTreatmentHistory();
    loadNotifications();
    checkCurrentMedicine();
    setInterval(checkCurrentMedicine, 60000); // Check every minute
});

// ---------- Authentication ----------
function checkAuthentication() {
    if (!localStorage.getItem('patientName') || localStorage.getItem('userRole') !== 'patient') {
        window.location.href = 'patient-login.html';
    }
}

function loadPatientInfo() {
    const name = localStorage.getItem('patientName') || 'Patient';
    const mobile = localStorage.getItem('patientMobile') || '';

    document.getElementById('patientNameDisplay').textContent = `Welcome, ${name}`;
    if (mobile) {
        document.getElementById('patientMobileDisplay').textContent = `+91 ${mobile}`;
    }
}

function handlePatientLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('patientName');
        localStorage.removeItem('patientMobile');
        localStorage.removeItem('userRole');
        window.location.href = 'patient-login.html';
    }
}

// ---------- Check Current Medicine Time ----------
function checkCurrentMedicine() {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`;

    // Find the next medicine
    const upcomingMedicine = medicineSchedule.find(med => {
        const [medHour, medMinute] = med.time.split(':').map(Number);
        const medTotalMinutes = medHour * 60 + medMinute;
        const currentTotalMinutes = currentHour * 60 + currentMinute;

        return !med.taken && medTotalMinutes >= currentTotalMinutes && medTotalMinutes <= currentTotalMinutes + 30;
    });

    if (upcomingMedicine) {
        const alertCard = document.getElementById('currentMedicineAlert');
        document.getElementById('currentMedicineName').textContent = `${upcomingMedicine.name} ${upcomingMedicine.dosage}`;
        document.getElementById('currentMedicineTime').textContent = formatTime(upcomingMedicine.time);
        document.querySelector('.alert-instruction').textContent = upcomingMedicine.instruction;

        if (alertCard && !alertCard.classList.contains('active')) {
            alertCard.classList.add('active');

            // Play sound if enabled
            if (reminderSoundEnabled) {
                playReminderSound();
            }

            // Send WhatsApp notification (simulated)
            showWhatsAppNotification();
        }
    }
}

// ---------- Medicine Timeline ----------
function loadMedicineTimeline() {
    const container = document.getElementById('medicineTimeline');
    if (!container) return;

    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    container.innerHTML = medicineSchedule.map(medicine => {
        const [medHour, medMinute] = medicine.time.split(':').map(Number);
        const medTotalMinutes = medHour * 60 + medMinute;
        const currentTotalMinutes = currentHour * 60 + currentMinute;

        let status = 'upcoming';
        let statusText = 'Upcoming';
        let statusClass = 'status-upcoming';

        if (medicine.taken) {
            status = 'taken';
            statusText = 'Taken ✓';
            statusClass = 'status-taken';
        } else if (medTotalMinutes < currentTotalMinutes) {
            status = 'missed';
            statusText = 'Missed';
            statusClass = 'status-missed';
        }

        return `
            <div class="medicine-time-item ${status}">
                <div class="medicine-time-badge">${formatTime(medicine.time)}</div>
                <div class="medicine-time-details">
                    <h4>${medicine.name} ${medicine.dosage}</h4>
                    <p>${medicine.instruction}</p>
                </div>
                <div class="medicine-status-badge ${statusClass}">
                    ${statusText}
                </div>
            </div>
        `;
    }).join('');
}

function formatTime(time) {
    const [hour, minute] = time.split(':').map(Number);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
    return `${displayHour}:${String(minute).padStart(2, '0')} ${period}`;
}

// ---------- Mark Medicine Taken ----------
function markMedicineTaken() {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // Find current medicine
    const medicine = medicineSchedule.find(med => {
        const [medHour, medMinute] = med.time.split(':').map(Number);
        const medTotalMinutes = medHour * 60 + medMinute;
        const currentTotalMinutes = currentHour * 60 + currentMinute;
        return !med.taken && medTotalMinutes >= currentTotalMinutes - 15 && medTotalMinutes <= currentTotalMinutes + 30;
    });

    if (medicine) {
        medicine.taken = true;
        loadMedicineTimeline();

        // Show success modal
        showSuccessModal();

        // Hide alert card
        const alertCard = document.getElementById('currentMedicineAlert');
        if (alertCard) {
            alertCard.style.display = 'none';
        }
    }
}

// ---------- Success Modal ----------
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// ---------- Reminder Sound ----------
function toggleReminderSound() {
    reminderSoundEnabled = !reminderSoundEnabled;
    const icon = document.getElementById('soundIcon');
    const text = document.getElementById('soundText');

    if (icon && text) {
        if (reminderSoundEnabled) {
            icon.className = 'fas fa-bell';
            text.textContent = 'Sound: ON';
        } else {
            icon.className = 'fas fa-bell-slash';
            text.textContent = 'Sound: OFF';
        }
    }
}

function playReminderSound() {
    // In real app, would play actual sound
    console.log('🔔 Medicine reminder sound played');
}

// ---------- WhatsApp Notification ----------
function showWhatsAppNotification() {
    const toast = document.getElementById('notificationToast');
    if (toast) {
        toast.classList.add('active');

        setTimeout(() => {
            toast.classList.remove('active');
        }, 5000);
    }
}

// ---------- Section Navigation ----------
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.patient-section');
    sections.forEach(section => {
        if (section.id && section.id.includes('-section')) {
            section.style.display = 'none';
        }
    });

    // Show selected section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.style.display = 'block';
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function hideSection() {
    const sections = document.querySelectorAll('.patient-section');
    sections.forEach(section => {
        if (section.id && section.id.includes('-section')) {
            section.style.display = 'none';
        }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Load Appointments ----------
function loadAppointments() {
    const container = document.getElementById('appointmentsList');
    if (!container) return;

    container.innerHTML = appointments.map(apt => `
        <div class="appointment-card-patient">
            <div class="appointment-date-large">
                <div class="day">${apt.date}</div>
                <div class="month">${apt.month}</div>
            </div>
            <div class="appointment-details-patient">
                <h3>${apt.doctor}</h3>
                <p><i class="fas fa-stethoscope"></i> ${apt.department}</p>
                <p><i class="fas fa-clock"></i> ${apt.time}</p>
                <p><i class="fas fa-hospital"></i> ${apt.hospital}</p>
            </div>
        </div>
    `).join('');
}

// ---------- Load Prescriptions ----------
function loadPrescriptions() {
    const container = document.getElementById('prescriptionsList');
    if (!container) return;

    container.innerHTML = prescriptions.map(prescription => `
        <div class="prescription-card-patient">
            <h3>Prescription - ${prescription.date}</h3>
            <p style="font-size: 1.2rem; color: #555; margin-bottom: 1.5rem;">
                <i class="fas fa-user-md"></i> ${prescription.doctor}
            </p>
            <div class="prescription-medicine-list">
                ${prescription.medicines.map(med => `
                    <div class="prescription-medicine-item">
                        <h4><i class="fas fa-pills"></i> ${med.name}</h4>
                        <p><strong>Dosage:</strong> ${med.dosage}</p>
                        <p><strong>Frequency:</strong> ${med.frequency}</p>
                        <p><strong>Duration:</strong> ${med.duration}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// ---------- Load Treatment History ----------
function loadTreatmentHistory() {
    const container = document.getElementById('historyTimeline');
    if (!container) return;

    container.innerHTML = treatmentHistory.map(item => `
        <div class="history-item">
            <span class="history-date">${item.date}</span>
            <h3>${item.title}</h3>
            <p><i class="fas fa-user-md"></i> ${item.doctor}</p>
            <p>${item.description}</p>
        </div>
    `).join('');
}

// ---------- Load Notifications ----------
function loadNotifications() {
    const container = document.getElementById('notificationsList');
    if (!container) return;

    const iconMap = {
        appointment: 'fa-calendar-check',
        medicine: 'fa-pills',
        report: 'fa-file-medical'
    };

    container.innerHTML = notifications.map(notif => `
        <div class="notification-item">
            <div class="notification-icon-large">
                <i class="fas ${iconMap[notif.type] || 'fa-bell'}"></i>
            </div>
            <div class="notification-content">
                <h4>${notif.title}</h4>
                <p>${notif.message}</p>
                <span class="notification-time">${notif.time}</span>
            </div>
        </div>
    `).join('');
}

// ---------- Simulate SMS Reminder (Backend Integration) ----------
function sendSMSReminder(medicine) {
    // In production, this would call backend API to send SMS via Twilio, etc.
    console.log(`📱 SMS Reminder: Time to take ${medicine.name} ${medicine.dosage}`);
    console.log(`Sent to: ${localStorage.getItem('patientMobile')}`);
}

function sendWhatsAppReminder(medicine) {
    // In production, this would integrate with WhatsApp Business API
    console.log(`📬 WhatsApp Reminder: Time to take ${medicine.name} ${medicine.dosage}`);
    console.log(`Sent to: +91${localStorage.getItem('patientMobile')}`);
}

// ---------- Simulate Automated Reminders ----------
setInterval(() => {
    checkCurrentMedicine();

    // Check if any medicine is due in next 30 minutes
    const now = new Date();
    const currentTotalMinutes = now.getHours() * 60 + now.getMinutes();

    medicineSchedule.forEach(medicine => {
        if (!medicine.taken) {
            const [medHour, medMinute] = medicine.time.split(':').map(Number);
            const medTotalMinutes = medHour * 60 + medMinute;
            const timeDiff = medTotalMinutes - currentTotalMinutes;

            // Send reminders 30 minutes before
            if (timeDiff === 30) {
                sendSMSReminder(medicine);
                sendWhatsAppReminder(medicine);
            }
        }
    });
}, 60000); // Check every minute

// Close modal when clicking outside
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('patient-modal')) {
        e.target.classList.remove('active');
    }
});
