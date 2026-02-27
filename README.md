# 🏥 Hospital Management System - Admin Dashboard

A comprehensive, modern hospital management system designed for system administrators and hospital management teams. Built with vanilla HTML, CSS, and JavaScript with a premium dark theme design.

## ✨ Features

### 📊 Dashboard
- **Real-time Statistics**: Track hospitals, staff, patients, and departments with live metrics
- **Interactive Charts**: Visual analytics powered by Chart.js
  - Patient admission trends (line chart)
  - Department distribution (doughnut chart)
  - Monthly patient flow (bar chart)
  - Staff distribution (pie chart)
  - Hospital occupancy rates (radar chart)
- **Activity Feed**: Recent system activities and notifications

### 🏥 Hospital Management
- Add new hospitals with complete details
- View and manage existing hospitals
- Filter by region, type, and status
- Edit hospital information
- Track capacity and staff counts
- Real-time search functionality

### 🏢 Department Management
- Create departments (Cardiology, Orthopedics, Neurology, Pediatrics, etc.)
- Visual department cards with color-coded icons
- Track doctors and nurses per department
- Edit and manage department details

### 👨‍⚕️ Staff Management
- **Tab-based Organization**: Doctors, Nurses, Other Staff
- Add new staff members
- Filter by specialization
- Detailed staff profiles
- Contact information management
- Status tracking (Active/Inactive)

### 🏥 Patient Management
- Register new patients
- Comprehensive patient records
- Filter by status (Active, Discharged, Critical)
- Track admission dates
- Hospital and department assignment
- Advanced search capabilities

### 📈 Analytics & Reports
- Monthly patient flow analysis
- Staff distribution insights
- Hospital occupancy tracking
- Export report functionality
- Custom date range selection

### 🔐 Permission Management
- Role-based access control
- Pre-defined roles:
  - **Super Admin**: Full system access
  - **Hospital Admin**: Hospital-level management
  - **Department Head**: Department-specific access
- Custom permission settings
- User count per role

## 🎨 Design Features

### Premium Dark Theme
- Modern glassmorphism effects
- Vibrant gradient accents
- Smooth micro-animations
- Responsive hover states
- Premium color palette using HSL values

### Color Scheme
- **Primary Blue**: `hsl(220, 85%, 58%)`
- **Secondary Purple**: `hsl(280, 75%, 62%)`
- **Success Green**: `hsl(142, 71%, 45%)`
- **Warning Orange**: `hsl(38, 92%, 50%)`
- **Danger Red**: `hsl(0, 84%, 60%)`

### Typography
- **Font Family**: Inter (Google Fonts)
- Clean, modern sans-serif
- Optimized for readability

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- No server required - runs entirely in the browser

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start managing your hospital system!

### File Structure
```
hospitality/
├── index.html          # Main HTML structure
├── style.css           # Complete design system
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## 💻 Usage

### Navigation
- Click on sidebar menu items to switch between sections
- Use the search bar in the header for quick searches
- Access notifications via the bell icon

### Adding Records

#### Add Hospital
1. Navigate to "Hospitals" section
2. Click "Add Hospital" button
3. Fill in the form:
   - Hospital Name
   - Hospital Type (General/Specialty/Teaching)
   - Location
   - Capacity (number of beds)
   - Contact information
4. Submit the form

#### Add Staff
1. Go to "Staff Management"
2. Select appropriate tab (Doctors/Nurses/Other Staff)
3. Click "Add Staff Member"
4. Enter staff details
5. Save

#### Register Patient
1. Navigate to "Patients" section
2. Click "Register Patient"
3. Enter patient information
4. Assign to hospital and department
5. Submit

### Filtering & Search
- Use the filter dropdowns to narrow down results by:
  - Region/Location
  - Type/Category
  - Status
- Search bars provide real-time filtering

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- **Desktop**: Full sidebar and expanded views
- **Tablet**: Adaptive layout with collapsible sidebar
- **Mobile**: Hamburger menu and stacked components

### Breakpoints
- Desktop: > 1200px
- Tablet: 968px - 1200px
- Mobile: < 968px

## 🛠️ Customization

### Adding New Departments
Edit the departments section in `index.html` and add corresponding styles in `style.css`:

```html
<div class="department-card">
    <div class="dept-icon your-color">
        <i class="fas fa-your-icon"></i>
    </div>
    <h3>Your Department</h3>
    <!-- ... -->
</div>
```

### Modifying Colors
Update CSS variables in `style.css`:

```css
:root {
    --primary-hue: 220;  /* Change hue value */
    --primary-500: hsl(var(--primary-hue), 85%, 58%);
}
```

### Adding Charts
Use Chart.js to add new visualizations in `script.js`:

```javascript
new Chart(ctx, {
    type: 'bar', // or 'line', 'pie', etc.
    data: { /* your data */ },
    options: { /* your options */ }
});
```

## 🔧 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Interactive functionality
- **Chart.js**: Data visualization
- **Font Awesome**: Icon library
- **Google Fonts**: Inter typeface

## 📊 Data Management

Currently uses local JavaScript arrays for data storage. For production:
- Integrate with backend API (REST/GraphQL)
- Connect to database (MySQL, PostgreSQL, MongoDB)
- Implement authentication system
- Add data validation and sanitization

## 🔒 Security Considerations

For production deployment:
- Implement proper authentication (JWT, OAuth)
- Add HTTPS encryption
- Sanitize all user inputs
- Implement CSRF protection
- Add rate limiting
- Use prepared statements for database queries

## 🚀 Future Enhancements

- [ ] Patient appointment scheduling
- [ ] Billing and insurance management
- [ ] Medical records and prescriptions
- [ ] Staff scheduling and shift management
- [ ] Inventory and pharmacy management
- [ ] Emergency room tracking
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Print reports functionality
- [ ] Data export (PDF, Excel)

## 📄 License

This project is open source and available for educational and commercial use.

## 👨‍💻 Developer

Created with ❤️ for hospital management teams worldwide.

---

**Note**: This is a front-end demonstration. For production use, integrate with a secure backend and database system.
