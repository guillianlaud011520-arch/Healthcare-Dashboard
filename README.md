# MediCare — Healthcare Dashboard

A modern, responsive healthcare dashboard built with HTML, CSS, and JavaScript. It provides an at-a-glance view of hospital operations including patient statistics, admissions trends, department distribution, real-time vitals monitoring, appointments, and recent activity.

![MediCare Dashboard](https://img.shields.io/badge/Status-Ready-brightgreen) ![License](https://img.shields.io/badge/License-MIT-blue) ![Version](https://img.shields.io/badge/Version-1.0.0-purple)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Technologies Used](#technologies-used)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [License](#license)

---

## 📖 Overview

**MediCare** is a front-end healthcare dashboard template designed for hospitals, clinics, and medical practices. It consolidates key operational metrics into a single, intuitive interface — helping doctors and administrators monitor patients, track appointments, and respond to critical alerts in real time.

The dashboard is fully static (no backend required) and uses simulated data, making it ideal as a UI prototype, a starting point for a full-stack application, or a design reference.

---

## ✨ Features

### 📊 Dashboard Analytics
| Feature | Description |
|---------|-------------|
| **Stats Cards** | Four KPI cards — Total Patients, Appointments, Active Cases, and Revenue — with trend indicators (up/down) and animated count-up on load |
| **Admissions Chart** | Interactive line chart comparing admitted vs. discharged patients over time, with a period selector (6 months / 12 months / Year to Date) |
| **Department Distribution** | Doughnut chart showing patient distribution across five departments: Cardiology, Neurology, Orthopedics, Pediatrics, and Oncology |

### 🏥 Healthcare Modules
- **Live Vitals Monitor** — Six vital signs tracked with status indicators:
  - Heart Rate (bpm)
  - Blood Pressure (mmHg)
  - Oxygen Saturation (%SpO₂)
  - Temperature (°F)
  - Respiratory Rate (rpm)
  - Glucose Level (mg/dL)
  - Values simulate real-time updates every 5 seconds with animated progress bars
- **Today's Appointments** — Scheduled appointments with patient avatars, times, durations, and status badges (Confirmed / Pending / Cancelled)
- **Recent Patients Table** — Patient list with avatars, IDs, departments, status pills (Stable / Recovering / Critical), and last visit dates
- **Recent Activity Feed** — Chronological timeline of events including new registrations, lab results, critical alerts, messages, and appointment scheduling

### 🎨 UI/UX
- **Collapsible Sidebar** — Eight-section navigation (Dashboard, Patients, Appointments, Vitals Monitor, Messages, Lab Reports, Billing, Settings) with badge notifications
- **Notification Panel** — Slide-out panel with critical alerts and recent notifications
- **Live Search** — Real-time filtering of patients and appointments by name, ID, or department
- **Fully Responsive** — Adapts seamlessly to desktop, tablet, and mobile screens with a hamburger menu and overlay on smaller devices
- **Smooth Animations** — Hover effects, transitions, animated counters, and pulsing live indicators
- **Modern Design** — Clean, professional aesthetic with the Inter font family and a cohesive indigo-based color palette

---

## 📁 Project Structure

```
sample website/
├── index.html              # Main HTML dashboard layout
├── css/
│   └── styles.css          # All styling (variables, layout, components, responsive)
├── js/
│   └── dashboard.js        # Chart.js initialization, interactivity, simulations
└── README.md               # This file
```

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- No additional software, build tools, or dependencies required

### Installation

1. **Download or clone** the project files to your local machine.
2. **Navigate** to the project directory:
   ```bash
   cd "sample website"
   ```
3. **Open** `index.html` in your browser:
   - Double-click the file, **or**
   - Run from the command line:
     ```bash
     # Windows
     start "" "index.html"

     # macOS
     open index.html

     # Linux
     xdg-open index.html
     ```

That's it! The dashboard will load and all charts, animations, and interactions will be active.

---

## 📖 Usage Guide

| Action | How To |
|--------|--------|
| **Switch chart period** | Use the dropdown selector above the admissions chart to toggle between 6 months, 12 months, and Year to Date |
| **Search** | Type in the search bar (top right) to filter patients and appointments by name, ID, or department |
| **View notifications** | Click the bell icon in the header to open the notification panel; click outside or the × button to close |
| **Navigate sections** | Click any item in the sidebar to switch the active section |
| **Mobile menu** | On screens ≤ 992px, click the hamburger icon (☰) in the header to toggle the sidebar |
| **Monitor vitals** | Vitals update automatically every 5 seconds — watch the values and progress bars change in real time |

---

## 🛠 Technologies Used

| Technology | Purpose | Source |
|------------|---------|--------|
| **HTML5** | Semantic page structure | — |
| **CSS3** | Styling, layout (Flexbox & Grid), animations, responsive design | — |
| **JavaScript (ES5/ES6)** | Interactivity, DOM manipulation, data simulation | — |
| **Chart.js 4.4.0** | Data visualization (line & doughnut charts) | [CDN](https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js) |
| **Inter Font** | Modern, readable typography | [Google Fonts](https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap) |
| **UI Avatars** | Generated patient and doctor avatar images | [ui-avatars.com](https://ui-avatars.com) |

> **Note:** Chart.js, the Inter font, and avatars are loaded via CDN — an internet connection is required for full functionality.

---

## 🎨 Customization

### Colors
All colors are defined as CSS variables in `css/styles.css` at the top of the file:
```css
:root {
    --primary: #4f46e5;      /* Main brand color */
    --success: #10b981;      /* Normal/positive status */
    --warning: #f59e0b;      /* Warning/elevated status */
    --danger: #ef4444;       /* Critical/error status */
    --purple: #8b5cf6;       /* Accent color */
    /* ... and more */
}
```
Change these values to re-theme the entire dashboard.

### Chart Data
Update the datasets in `js/dashboard.js`:
```javascript
const admissionsData = {
    '6m':  { labels: [...], admitted: [...], discharged: [...] },
    '12m': { labels: [...], admitted: [...], discharged: [...] },
    'ytd': { labels: [...], admitted: [...], discharged: [...] }
};
```

### Department Distribution
Modify the doughnut chart data in `js/dashboard.js`:
```javascript
const departmentChart = new Chart(departmentCtx, {
    data: {
        labels: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Oncology'],
        datasets: [{ data: [32, 24, 18, 15, 11], ... }]
    }
});
```

### Patients & Appointments
Edit the HTML in `index.html` — look for the `.patients-table` and `.appointments-list` sections to add, remove, or modify entries.

### Vitals Update Interval
Change the simulation frequency in `js/dashboard.js`:
```javascript
setInterval(function () { ... }, 5000);  // Currently 5 seconds
```

---

## 🌐 Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome  | ✅ (latest) |
| Firefox | ✅ (latest) |
| Edge    | ✅ (latest) |
| Safari  | ✅ (latest) |
| IE 11   | ❌ (not supported) |

---

## 📄 License

This project is licensed under the **MIT License** — you are free to use, modify, and distribute it for personal or commercial purposes.

---

## 🙌 Acknowledgments

- [Chart.js](https://www.chartjs.org/) — open-source charting library
- [Inter Font](https://rsms.me/inter/) — by Rasmus Andersson
- [UI Avatars](https://ui-avatars.com/) — avatar generation service
- Icons based on [Feather Icons](https://feathericons.com/) (inline SVG)

---

**Built with care for healthcare professionals.** 🏥💙