// ===== MediCare Healthcare Dashboard - JavaScript =====

document.addEventListener('DOMContentLoaded', function () {

    // ===== Chart.js Global Defaults =====
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#64748b';
    Chart.defaults.borderColor = '#f1f5f9';

    // ===== Data Sets =====
    const admissionsData = {
        '6m': {
            labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
            admitted: [320, 410, 380, 520, 490, 610],
            discharged: [280, 350, 340, 460, 430, 540]
        },
        '12m': {
            labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
            admitted: [290, 340, 310, 380, 350, 300, 320, 410, 380, 520, 490, 610],
            discharged: [250, 310, 290, 340, 320, 280, 280, 350, 340, 460, 430, 540]
        },
        'ytd': {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
            admitted: [350, 300, 320, 410, 380, 520, 490, 610],
            discharged: [320, 280, 280, 350, 340, 460, 430, 540]
        }
    };

    // ===== Admissions Chart (Line) =====
    const admissionsCtx = document.getElementById('admissionsChart').getContext('2d');

    // Create gradient for the chart
    const gradient1 = admissionsCtx.createLinearGradient(0, 0, 0, 300);
    gradient1.addColorStop(0, 'rgba(79, 70, 229, 0.25)');
    gradient1.addColorStop(1, 'rgba(79, 70, 229, 0)');

    const gradient2 = admissionsCtx.createLinearGradient(0, 0, 0, 300);
    gradient2.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
    gradient2.addColorStop(1, 'rgba(16, 185, 129, 0)');

    const admissionsChart = new Chart(admissionsCtx, {
        type: 'line',
        data: {
            labels: admissionsData['6m'].labels,
            datasets: [
                {
                    label: 'Admitted',
                    data: admissionsData['6m'].admitted,
                    borderColor: '#4f46e5',
                    backgroundColor: gradient1,
                    borderWidth: 2.5,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#4f46e5',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                },
                {
                    label: 'Discharged',
                    data: admissionsData['6m'].discharged,
                    borderColor: '#10b981',
                    backgroundColor: gradient2,
                    borderWidth: 2.5,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#10b981',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 16,
                        font: { size: 12, weight: '500' }
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#fff',
                    bodyColor: '#e2e8f0',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8,
                    displayColors: true,
                    usePointStyle: true,
                    titleFont: { size: 13, weight: '600' },
                    bodyFont: { size: 12 }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    border: { display: false }
                },
                y: {
                    beginAtZero: true,
                    grid: { color: '#f1f5f9' },
                    border: { display: false },
                    ticks: { padding: 8 }
                }
            }
        }
    });

    // ===== Period Selector =====
    const admissionPeriod = document.getElementById('admissionPeriod');
    admissionPeriod.addEventListener('change', function (e) {
        const period = e.target.value;
        const data = admissionsData[period];
        admissionsChart.data.labels = data.labels;
        admissionsChart.data.datasets[0].data = data.admitted;
        admissionsChart.data.datasets[1].data = data.discharged;
        admissionsChart.update();
    });

    // ===== Department Chart (Doughnut) =====
    const departmentCtx = document.getElementById('departmentChart').getContext('2d');
    const departmentChart = new Chart(departmentCtx, {
        type: 'doughnut',
        data: {
            labels: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Oncology'],
            datasets: [{
                data: [32, 24, 18, 15, 11],
                backgroundColor: [
                    '#4f46e5',
                    '#06b6d4',
                    '#10b981',
                    '#f59e0b',
                    '#8b5cf6'
                ],
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 14,
                        font: { size: 11, weight: '500' },
                        boxWidth: 8,
                        boxHeight: 8
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#fff',
                    bodyColor: '#e2e8f0',
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: function (context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });

    // ===== Sidebar Toggle (Desktop) =====
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const menuBtn = document.getElementById('menuBtn');

    // Create overlay element for mobile
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);

    menuBtn.addEventListener('click', function () {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    sidebarToggle.addEventListener('click', function () {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    overlay.addEventListener('click', function () {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        notifPanel.classList.remove('active');
    });

    // ===== Notification Panel =====
    const notifBtn = document.getElementById('notifBtn');
    const notifPanel = document.getElementById('notifPanel');
    const notifClose = document.getElementById('notifClose');

    notifBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        notifPanel.classList.toggle('active');
    });

    notifClose.addEventListener('click', function () {
        notifPanel.classList.remove('active');
    });

    // Close notification panel when clicking outside
    document.addEventListener('click', function (e) {
        if (!notifPanel.contains(e.target) && !notifBtn.contains(e.target)) {
            notifPanel.classList.remove('active');
        }
    });

    // ===== Navigation Active State =====
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(function (item) {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            navItems.forEach(function (nav) {
                nav.classList.remove('active');
            });
            item.classList.add('active');

            // Close sidebar on mobile after navigation
            if (window.innerWidth <= 992) {
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
            }
        });
    });

    // ===== Search Filter =====
    const searchInput = document.getElementById('searchInput');
    const patientRows = document.querySelectorAll('.patients-table tbody tr');
    const appointmentItems = document.querySelectorAll('.appointment-item');

    searchInput.addEventListener('input', function (e) {
        const query = e.target.value.toLowerCase().trim();

        // Filter patient table
        patientRows.forEach(function (row) {
            const name = row.querySelector('.patient-name').textContent.toLowerCase();
            const id = row.querySelector('.patient-id').textContent.toLowerCase();
            const dept = row.querySelectorAll('td')[1].textContent.toLowerCase();
            const matches = name.includes(query) || id.includes(query) || dept.includes(query);
            row.style.display = matches ? '' : 'none';
        });

        // Filter appointments
        appointmentItems.forEach(function (item) {
            const name = item.querySelector('h4').textContent.toLowerCase();
            const type = item.querySelector('p').textContent.toLowerCase();
            const matches = name.includes(query) || type.includes(query);
            item.style.display = matches ? '' : 'none';
        });
    });

    // ===== Live Vitals Simulation =====
    const vitalValues = document.querySelectorAll('.vital-value');
    const vitalBars = document.querySelectorAll('.vital-bar-fill');

    // Simulate real-time vital signs updates
    setInterval(function () {
        vitalValues.forEach(function (el, index) {
            const text = el.textContent.trim();
            const num = parseInt(text);

            if (!isNaN(num)) {
                // Add small random variation
                const variation = Math.floor(Math.random() * 5) - 2;
                const newVal = Math.max(1, num + variation);
                const unit = el.querySelector('.vital-unit');
                const unitText = unit ? unit.outerHTML : '';

                // Update with subtle animation
                el.style.opacity = '0.5';
                setTimeout(function () {
                    el.innerHTML = newVal + ' ' + unitText;
                    el.style.opacity = '1';
                }, 200);

                // Update bar width
                if (vitalBars[index]) {
                    const currentWidth = parseFloat(vitalBars[index].style.width);
                    const newWidth = Math.min(100, Math.max(10, currentWidth + (Math.random() * 6 - 3)));
                    vitalBars[index].style.width = newWidth + '%';
                }
            }
        });
    }, 5000);

    // ===== Animate Stats on Load =====
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(function (el) {
        const text = el.textContent;
        const hasComma = text.includes(',');
        const hasDollar = text.includes('$');
        const hasK = text.includes('K');
        const numStr = text.replace(/[^0-9.]/g, '');
        const target = parseFloat(numStr);

        if (!isNaN(target)) {
            let current = 0;
            const increment = target / 40;
            const interval = setInterval(function () {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(interval);
                }
                let display = Math.floor(current);
                if (hasComma) display = display.toLocaleString();
                if (hasDollar) display = '$' + display;
                if (hasK) display = display + 'K';
                el.textContent = display;
            }, 25);
        }
    });

    // ===== Animate Vital Bars on Load =====
    vitalBars.forEach(function (bar) {
        const targetWidth = bar.style.width;
        bar.style.width = '0';
        setTimeout(function () {
            bar.style.width = targetWidth;
        }, 300);
    });

    // ===== Window Resize Handler =====
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            if (window.innerWidth > 992) {
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
            }
        }, 250);
    });

    // ===== Appointment Item Click =====
    appointmentItems.forEach(function (item) {
        item.addEventListener('click', function () {
            const name = item.querySelector('h4').textContent;
            const type = item.querySelector('p').textContent;
            const status = item.querySelector('.appointment-status').textContent;
            console.log('Appointment selected:', name, '-', type, '(' + status + ')');
        });
    });

    // ===== Patient Row Click =====
    patientRows.forEach(function (row) {
        row.addEventListener('click', function () {
            const name = row.querySelector('.patient-name').textContent;
            const id = row.querySelector('.patient-id').textContent;
            console.log('Patient selected:', name, id);
        });
    });

    // ===== Current Time Display in Console =====
    const now = new Date();
    console.log('MediCare Dashboard initialized at:', now.toLocaleString());
    console.log('Dashboard ready for use.');
});