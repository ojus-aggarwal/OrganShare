// Sample hospital data
const hospitals = [
    {
        id: 1,
        name: 'AIIMS Delhi',
        city: 'New Delhi',
        phone: '+91-11-26588500',
        email: 'contact@aiimsdelhi.in',
        address: 'Ansari Nagar, New Delhi - 110029',
        organs: ['Kidney']
    },
    {
        id: 2,
        name: 'Fortis Hospital',
        city: 'Bengaluru',
        phone: '+91-80-66214444',
        email: 'info@fortisbengaluru.in',
        address: 'Bannerghatta Road, Bengaluru - 560076',
        organs: ['Liver']
    },
    {
        id: 3,
        name: 'Apollo Hospitals',
        city: 'Chennai',
        phone: '+91-44-28293333',
        email: 'support@apollochennai.in',
        address: 'Greams Road, Chennai - 600006',
        organs: ['Heart']
    },
    {
        id: 4,
        name: 'Tata Memorial Hospital',
        city: 'Mumbai',
        phone: '+91-22-24177000',
        email: 'contact@tatamemorial.in',
        address: 'Parel, Mumbai - 400012',
        organs: ['Bone Marrow']
    },
    {
        id: 5,
        name: 'Max Super Speciality Hospital',
        city: 'New Delhi',
        phone: '+91-11-26515050',
        email: 'info@maxhealthcare.in',
        address: 'Saket, New Delhi - 110017',
        organs: ['Lung']
    },
    {
        id: 6,
        name: 'Narayana Health',
        city: 'Bengaluru',
        phone: '+91-80-71222333',
        email: 'contact@narayanahealth.in',
        address: 'Bommasandra, Bengaluru - 560099',
        organs: ['Heart']
    },
    {
        id: 7,
        name: 'CMC Vellore',
        city: 'Vellore',
        phone: '+91-416-2281000',
        email: 'info@cmcvellore.in',
        address: 'IDA Scudder Road, Vellore - 632004',
        organs: ['Kidney']
    },
    {
        id: 8,
        name: 'Ruby Hall Clinic',
        city: 'Pune',
        phone: '+91-20-66035000',
        email: 'contact@rubyhall.in',
        address: 'Sassoon Road, Pune - 411001',
        organs: ['Liver']
    }
];


// Display hospitals
function displayHospitals(hospitalsToDisplay) {
    const hospitalGrid = document.getElementById('hospitalGrid');
    
    hospitalGrid.innerHTML = hospitalsToDisplay.map(hospital => `
        <div class="hospital-card">
            <div class="hospital-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2v20M2 12h20M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20z"></path>
                    <line x1="12" y1="8" x2="12" y2="16"></line>
                    <line x1="8" y1="12" x2="16" y2="12"></line>
                </svg>
            </div>
            <h3 class="hospital-name">${hospital.name}</h3>
            <div class="hospital-info">
                <div class="hospital-info-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${hospital.city}
                </div>
                <div class="hospital-info-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    ${hospital.phone}
                </div>
                <div class="hospital-info-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    ${hospital.email}
                </div>
            </div>
            <div class="hospital-divider">
                <p class="organs-label">Available Organs:</p>
                <div class="organs-list">
                    ${hospital.organs.map(organ => `
                        <span class="organ-tag">${organ}</span>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize - display all hospitals
displayHospitals(hospitals);