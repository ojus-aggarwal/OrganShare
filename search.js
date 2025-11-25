// Sample data for demonstration
const searchResults = [
    {
        id: 1,
        hospital: 'AIIMS Delhi',
        organ: 'Kidney',
        city: 'New Delhi',
        available: 4,
        bloodGroup: 'A+',
        phone: '+91-11-26588500'
    },
    
    {
        id: 2,
        hospital: 'Fortis Hospital',
        organ: 'Liver',
        city: 'Bengaluru',
        available: 2,
        bloodGroup: 'B+',
        phone: '+91-80-66214444'
    },
    {
        id: 3,
        hospital: 'Apollo Hospitals',
        organ: 'Heart',
        city: 'Chennai',
        available: 1,
        bloodGroup: 'O-',
        phone: '+91-44-28293333'
    },
    {
        id: 4,
        hospital: 'Tata Memorial Hospital',
        organ: 'Bone Marrow',
        city: 'Mumbai',
        available: 5,
        bloodGroup: 'AB+',
        phone: '+91-22-24177000'
    },
    {
        id: 5,
        hospital: 'Max Super Speciality Hospital',
        organ: 'Lung',
        city: 'New Delhi',
        available: 3,
        bloodGroup: 'A-',
        phone: '+91-11-26515050'
    },

    {
        id: 6,
        hospital: 'Narayana Health',
        organ: 'Heart',
        city: 'Bengaluru',
        available: 2,
        bloodGroup: 'B-',
        phone: '+91-80-71222333'
    },
    {
        id: 7,
        hospital: 'CMC Vellore',
        organ: 'Kidney',
        city: 'Vellore',
        available: 6,
        bloodGroup: 'O+',
        phone: '+91-416-2281000'
    },
    {
        id: 8,
        hospital: 'Ruby Hall Clinic',
        organ: 'Liver',
        city: 'Pune',
        available: 2,
        bloodGroup: 'A+',
        phone: '+91-20-66035000'
    }

];

let filteredResults = [...searchResults];

// Display results
function displayResults(results) {
    const resultsList = document.getElementById('resultsList');
    
    if (results.length === 0) {
        resultsList.innerHTML = `
            <div class="result-card">
                <p style="text-align: center; color: #6b7280;">No results found. Try adjusting your filters.</p>
            </div>
        `;
        return;
    }
    
    resultsList.innerHTML = results.map(result => `
        <div class="result-card">
            <div class="result-info">
                <h3>${result.hospital}</h3>
                <div class="result-location">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${result.city}
                </div>
                <p class="result-details">
                    <strong>Available:</strong> ${result.organ} (${result.available})<br>
                    <strong>Blood Group:</strong> ${result.bloodGroup}<br>
                    <strong>Phone:</strong> ${result.phone}
                </p>
            </div>
            <button class="btn btn-primary" onclick="contactHospital('${result.hospital}', '${result.phone}')">
                Contact
            </button>
        </div>
    `).join('');
}

// Apply filters
function applyFilters() {
    const cityFilter = document.getElementById('cityFilter').value;
    const organFilter = document.getElementById('organFilter').value;
    const bloodGroupFilter = document.getElementById('bloodGroupFilter').value;
    
    filteredResults = searchResults.filter(result => {
        const matchCity = !cityFilter || result.city === cityFilter;
        const matchOrgan = !organFilter || result.organ === organFilter;
        const matchBloodGroup = !bloodGroupFilter || result.bloodGroup === bloodGroupFilter;
        
        return matchCity && matchOrgan && matchBloodGroup;
    });

    displayResults(filteredResults);
    showNotification(`Found ${filteredResults.length} result(s)`, 'success');
}

// Contact hospital
function contactHospital(hospitalName, phone) {
    alert(`Contact ${hospitalName}\nPhone: ${phone}\n\nIn a real application, this would initiate contact through the platform or provide detailed contact information.`);
}

// Initialize - display all results
displayResults(searchResults);