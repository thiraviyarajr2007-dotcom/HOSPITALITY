// ========================================
// Hospital Management System - JavaScript
// Admin Dashboard Functionality
// ========================================

// ---------- Data Storage ----------
let hospitals = [
    { id: 'HOS001', name: 'City General Hospital', location: 'New York, NY', type: 'General', capacity: 500, staff: 342, status: 'Active' },
    { id: 'HOS002', name: 'St. Mary Medical Center', location: 'Los Angeles, CA', type: 'Specialty', capacity: 350, staff: 278, status: 'Active' },
    { id: 'HOS003', name: 'Metropolitan Hospital', location: 'Chicago, IL', type: 'General', capacity: 600, staff: 425, status: 'Active' },
    { id: 'HOS004', name: 'University Medical Center', location: 'Boston, MA', type: 'Teaching', capacity: 450, staff: 389, status: 'Active' },
];

let patients = [
    { id: 'PAT001', name: 'John Doe', age: 45, gender: 'Male', hospital: 'City General Hospital', department: 'Cardiology', admissionDate: '2024-12-10', status: 'Active' },
    { id: 'PAT002', name: 'Jane Smith', age: 32, gender: 'Female', hospital: 'St. Mary Medical Center', department: 'Neurology', admissionDate: '2024-12-12', status: 'Active' },
    { id: 'PAT003', name: 'Robert Johnson', age: 58, gender: 'Male', hospital: 'City General Hospital', department: 'Orthopedics', admissionDate: '2024-12-08', status: 'Critical' },
];

// ---------- Navigation ----------
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeTabs();
    initializeCharts();
    loadHospitalsTable();
    loadPatientsTable();
});

function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('pageTitle');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all nav items and sections
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked nav item
            this.classList.add('active');
            
            // Show corresponding section
            const sectionId = this.getAttribute('data-section');
            const activeSection = document.getElementById(sectionId);
            if (activeSection) {
                activeSection.classList.add('active');
                
                // Update page title
                const sectionName = this.querySelector('span').textContent;
                pageTitle.textContent = sectionName;
            }
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.querySelector('.sidebar');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }

    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
        });
    }
}

// ---------- Tabs Management ----------
function initializeTabs() {
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show corresponding content
            const activeContent = document.getElementById(tabId);
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });
}

// ---------- Charts ----------
function initializeCharts() {
    // Admissions Chart
    const admissionsCtx = document.getElementById('admissionsChart');
    if (admissionsCtx) {
        new Chart(admissionsCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Patient Admissions',
                    data: [65, 78, 90, 81, 95, 70, 85],
                    borderColor: 'hsl(220, 85%, 58%)',
                    backgroundColor: 'hsla(220, 85%, 58%, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: 'hsl(220, 85%, 58%)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        },
                        ticks: {
                            color: 'hsl(0, 0%, 70%)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'hsl(0, 0%, 70%)'
                        }
                    }
                }
            }
        });
    }

    // Department Chart
    const departmentCtx = document.getElementById('departmentChart');
    if (departmentCtx) {
        new Chart(departmentCtx, {
            type: 'doughnut',
            data: {
                labels: ['Cardiology', 'Orthopedics', 'Neurology', 'Pediatrics', 'Emergency'],
                datasets: [{
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        'hsl(220, 85%, 58%)',
                        'hsl(142, 71%, 45%)',
                        'hsl(280, 75%, 62%)',
                        'hsl(38, 92%, 50%)',
                        'hsl(0, 84%, 60%)'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'hsl(0, 0%, 70%)',
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
    }

    // Monthly Flow Chart
    const monthlyFlowCtx = document.getElementById('monthlyFlowChart');
    if (monthlyFlowCtx) {
        new Chart(monthlyFlowCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Admissions',
                    data: [850, 920, 880, 950, 1020, 980, 1100, 1050, 990, 1080, 1150, 1200],
                    backgroundColor: 'hsl(220, 85%, 58%)',
                    borderRadius: 8
                }, {
                    label: 'Discharges',
                    data: [800, 880, 850, 920, 980, 950, 1050, 1000, 950, 1030, 1100, 1150],
                    backgroundColor: 'hsl(142, 71%, 45%)',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: 'hsl(0, 0%, 70%)',
                            usePointStyle: true,
                            padding: 20
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        },
                        ticks: {
                            color: 'hsl(0, 0%, 70%)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'hsl(0, 0%, 70%)'
                        }
                    }
                }
            }
        });
    }

    // Staff Distribution Chart
    const staffDistCtx = document.getElementById('staffDistributionChart');
    if (staffDistCtx) {
        new Chart(staffDistCtx, {
            type: 'pie',
            data: {
                labels: ['Doctors', 'Nurses', 'Technicians', 'Admin Staff'],
                datasets: [{
                    data: [320, 580, 220, 127],
                    backgroundColor: [
                        'hsl(220, 85%, 58%)',
                        'hsl(280, 75%, 62%)',
                        'hsl(142, 71%, 45%)',
                        'hsl(38, 92%, 50%)'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'hsl(0, 0%, 70%)',
                            padding: 15
                        }
                    }
                }
            }
        });
    }

    // Occupancy Chart
    const occupancyCtx = document.getElementById('occupancyChart');
    if (occupancyCtx) {
        new Chart(occupancyCtx, {
            type: 'radar',
            data: {
                labels: ['City General', 'St. Mary', 'Metropolitan', 'University MC'],
                datasets: [{
                    label: 'Occupancy Rate (%)',
                    data: [85, 78, 92, 88],
                    borderColor: 'hsl(220, 85%, 58%)',
                    backgroundColor: 'hsla(220, 85%, 58%, 0.2)',
                    borderWidth: 2,
                    pointBackgroundColor: 'hsl(220, 85%, 58%)',
                    pointBorderColor: '#fff',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'hsl(0, 0%, 70%)',
                            backdropColor: 'transparent'
                        },
                        pointLabels: {
                            color: 'hsl(0, 0%, 70%)'
                        }
                    }
                }
            }
        });
    }
}

// ---------- Hospital Management ----------
function loadHospitalsTable() {
    const tbody = document.getElementById('hospitalsTableBody');
    if (!tbody) return;

    tbody.innerHTML = hospitals.map(hospital => `
        <tr>
            <td><strong>${hospital.id}</strong></td>
            <td>${hospital.name}</td>
            <td>${hospital.location}</td>
            <td><span class="badge-type">${hospital.type}</span></td>
            <td>${hospital.capacity} beds</td>
            <td>${hospital.staff}</td>
            <td><span class="badge-status ${hospital.status.toLowerCase()}">${hospital.status}</span></td>
            <td>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="btn-icon" onclick="editHospital('${hospital.id}')" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" onclick="viewHospital('${hospital.id}')" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon danger" onclick="deleteHospital('${hospital.id}')" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function editHospital(id) {
    const hospital = hospitals.find(h => h.id === id);
    if (hospital) {
        showNotification(`Editing ${hospital.name}`, 'info');
        // Modal logic would go here
    }
}

function viewHospital(id) {
    const hospital = hospitals.find(h => h.id === id);
    if (hospital) {
        showNotification(`Viewing ${hospital.name} details`, 'info');
    }
}

function deleteHospital(id) {
    if (confirm('Are you sure you want to delete this hospital?')) {
        hospitals = hospitals.filter(h => h.id !== id);
        loadHospitalsTable();
        showNotification('Hospital deleted successfully', 'success');
    }
}

// ---------- Patient Management ----------
function loadPatientsTable() {
    const tbody = document.getElementById('patientsTableBody');
    if (!tbody) return;

    tbody.innerHTML = patients.map(patient => `
        <tr>
            <td><strong>${patient.id}</strong></td>
            <td>${patient.name}</td>
            <td>${patient.age}</td>
            <td>${patient.gender}</td>
            <td>${patient.hospital}</td>
            <td>${patient.department}</td>
            <td>${patient.admissionDate}</td>
            <td><span class="badge-status ${patient.status.toLowerCase()}">${patient.status}</span></td>
            <td>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="btn-icon" onclick="editPatient('${patient.id}')" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" onclick="viewPatient('${patient.id}')" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function editPatient(id) {
    showNotification('Edit patient functionality', 'info');
}

function viewPatient(id) {
    showNotification('View patient details', 'info');
}

// ---------- Modal Management ----------
function showAddHospitalModal() {
    const modal = document.getElementById('addHospitalModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function showAddDepartmentModal() {
    showNotification('Add Department feature coming soon', 'info');
}

function showAddStaffModal() {
    showNotification('Add Staff feature coming soon', 'info');
}

function showAddPatientModal() {
    showNotification('Add Patient feature coming soon', 'info');
}

function showAddRoleModal() {
    showNotification('Add Role feature coming soon', 'info');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// ---------- Form Handling ----------
function handleAddHospital(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const newHospital = {
        id: `HOS${String(hospitals.length + 1).padStart(3, '0')}`,
        name: formData.get('name') || e.target.querySelector('input[type="text"]').value,
        location: formData.get('location') || e.target.querySelectorAll('input[type="text"]')[1].value,
        type: formData.get('type') || e.target.querySelector('select').value,
        capacity: parseInt(formData.get('capacity')) || parseInt(e.target.querySelector('input[type="number"]').value),
        staff: Math.floor(Math.random() * 300) + 100, // Random for demo
        status: 'Active'
    };
    
    hospitals.push(newHospital);
    loadHospitalsTable();
    closeModal('addHospitalModal');
    showNotification('Hospital added successfully!', 'success');
    
    e.target.reset();
}

// ---------- Notifications ----------
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 90px;
                right: 30px;
                background: var(--dark-800);
                border: 1px solid var(--dark-600);
                border-radius: var(--radius-md);
                padding: 1rem 1.5rem;
                display: flex;
                align-items: center;
                gap: 0.75rem;
                box-shadow: var(--shadow-lg);
                z-index: 3000;
                animation: slideInRight 0.3s ease;
            }
            
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            .notification-success {
                border-left: 4px solid var(--success-500);
                color: var(--success-500);
            }
            
            .notification-error {
                border-left: 4px solid var(--danger-500);
                color: var(--danger-500);
            }
            
            .notification-info {
                border-left: 4px solid var(--primary-500);
                color: var(--primary-500);
            }
            
            .badge-status {
                padding: 0.35rem 0.75rem;
                border-radius: var(--radius-sm);
                font-size: 0.8rem;
                font-weight: 600;
                display: inline-block;
            }
            
            .badge-status.active {
                background: hsla(142, 71%, 45%, 0.15);
                color: var(--success-500);
            }
            
            .badge-status.critical {
                background: hsla(0, 84%, 60%, 0.15);
                color: var(--danger-500);
            }
            
            .badge-type {
                padding: 0.25rem 0.6rem;
                background: var(--dark-700);
                border-radius: var(--radius-sm);
                font-size: 0.85rem;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ---------- Search Functionality ----------
const hospitalSearch = document.getElementById('hospitalSearch');
if (hospitalSearch) {
    hospitalSearch.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredHospitals = hospitals.filter(h => 
            h.name.toLowerCase().includes(searchTerm) ||
            h.location.toLowerCase().includes(searchTerm) ||
            h.type.toLowerCase().includes(searchTerm)
        );
        
        // Update table with filtered results
        const tbody = document.getElementById('hospitalsTableBody');
        if (tbody) {
            tbody.innerHTML = filteredHospitals.map(hospital => `
                <tr>
                    <td><strong>${hospital.id}</strong></td>
                    <td>${hospital.name}</td>
                    <td>${hospital.location}</td>
                    <td><span class="badge-type">${hospital.type}</span></td>
                    <td>${hospital.capacity} beds</td>
                    <td>${hospital.staff}</td>
                    <td><span class="badge-status ${hospital.status.toLowerCase()}">${hospital.status}</span></td>
                    <td>
                        <div style="display: flex; gap: 0.5rem;">
                            <button class="btn-icon" onclick="editHospital('${hospital.id}')" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-icon" onclick="viewHospital('${hospital.id}')" title="View">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-icon danger" onclick="deleteHospital('${hospital.id}')" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }
    });
}

const patientSearch = document.getElementById('patientSearch');
if (patientSearch) {
    patientSearch.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredPatients = patients.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.hospital.toLowerCase().includes(searchTerm) ||
            p.department.toLowerCase().includes(searchTerm)
        );
        
        // Update table with filtered results
        const tbody = document.getElementById('patientsTableBody');
        if (tbody) {
            tbody.innerHTML = filteredPatients.map(patient => `
                <tr>
                    <td><strong>${patient.id}</strong></td>
                    <td>${patient.name}</td>
                    <td>${patient.age}</td>
                    <td>${patient.gender}</td>
                    <td>${patient.hospital}</td>
                    <td>${patient.department}</td>
                    <td>${patient.admissionDate}</td>
                    <td><span class="badge-status ${patient.status.toLowerCase()}">${patient.status}</span></td>
                    <td>
                        <div style="display: flex; gap: 0.5rem;">
                            <button class="btn-icon" onclick="editPatient('${patient.id}')" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-icon" onclick="viewPatient('${patient.id}')" title="View">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }
    });
}
