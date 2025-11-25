// Check if user is logged in
if (!isLoggedIn()) {
    window.location.href = 'login.html';
}

// Load user data
const userData = getUserData();
if (userData) {
    document.getElementById('userName').textContent = userData.name;
    document.getElementById('userCity').textContent = userData.city;
    document.getElementById('userBloodGroup').textContent = userData.bloodGroup;
}

// Check donor and request status
const isDonor = localStorage.getItem('isDonor') === 'true';
const hasRequest = localStorage.getItem('hasRequest') === 'true';

// Update donor status display
function updateDonorStatus() {
    const donorStatus = document.getElementById('donorStatus');
    if (isDonor) {
        donorStatus.innerHTML = `
            <div class="status-badge">
                ✓ You are registered as a donor
            </div>
            <button onclick="deactivateDonor()" class="status-link" style="margin-top: 0.5rem; color: #ef4444; cursor: pointer; background: none; border: none; text-decoration: underline;">
                Deactivate
            </button>
        `;
    } else {
        donorStatus.innerHTML = `
            <button id="donorBtn" class="btn btn-primary" onclick="openDonorModal()">Register as Donor</button>
        `;
    }
}

// Update request status display
function updateRequestStatus() {
    const requestStatus = document.getElementById('requestStatus');
    if (hasRequest) {
        requestStatus.innerHTML = `
            <div class="status-badge blue">
                ✓ You have an active request
            </div>
            <a href="search.html" class="status-link" style="margin-top: 0.5rem; display: inline-block;">
                View Matches
            </a>
        `;
    } else {
        requestStatus.innerHTML = `
            <button id="requestBtn" class="btn btn-secondary" onclick="openRequestModal()">Submit Request</button>
        `;
    }
}

// Initialize status displays
updateDonorStatus();
updateRequestStatus();

// Modal functions
function openDonorModal() {
    document.getElementById('donorModal').classList.add('active');
}

function closeDonorModal() {
    document.getElementById('donorModal').classList.remove('active');
}

function openRequestModal() {
    document.getElementById('requestModal').classList.add('active');
}

function closeRequestModal() {
    document.getElementById('requestModal').classList.remove('active');
}

// Close modals when clicking outside
document.getElementById('donorModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeDonorModal();
    }
});

document.getElementById('requestModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeRequestModal();
    }
});

// Handle donor form submission
document.getElementById('donorForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const checkboxes = document.querySelectorAll('input[name="organs"]:checked');
    const selectedOrgans = Array.from(checkboxes).map(cb => cb.value);
    
    if (selectedOrgans.length === 0) {
        showNotification('Please select at least one organ to donate', 'error');
        return;
    }
    
    const emergencyContact = document.getElementById('emergencyContact').value;
    
    if (!validatePhone(emergencyContact)) {
        showNotification('Please enter a valid emergency contact number', 'error');
        return;
    }
    
    // Store donor data
    const donorData = {
        userId: userData.email,
        userName: userData.name,
        city: userData.city,
        bloodGroup: userData.bloodGroup,
        organs: selectedOrgans,
        emergencyContact: emergencyContact,
        registeredDate: new Date().toISOString()
    };
    
    localStorage.setItem('isDonor', 'true');
    localStorage.setItem('donorData', JSON.stringify(donorData));
    
    // Add to global donors list for hospitals to see
    let allDonors = JSON.parse(localStorage.getItem('allDonorRegistrations') || '[]');
    
    // Check if donor already exists
    const existingIndex = allDonors.findIndex(d => d.userId === userData.email);
    if (existingIndex !== -1) {
        allDonors[existingIndex] = donorData;
    } else {
        allDonors.push(donorData);
    }
    
    localStorage.setItem('allDonorRegistrations', JSON.stringify(allDonors));
    
    showNotification('Successfully registered as a donor!', 'success');
    closeDonorModal();
    
    // Update the display
    location.reload();
});

// Handle request form submission
document.getElementById('requestForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const organNeeded = document.getElementById('organNeeded').value;
    const urgency = document.getElementById('urgency').value;
    const medicalDetails = document.getElementById('medicalDetails').value;
    
    if (!organNeeded) {
        showNotification('Please select an organ', 'error');
        return;
    }
    
    if (medicalDetails.trim().length < 10) {
        showNotification('Please provide more detailed medical information', 'error');
        return;
    }
    
    // Generate unique request ID
    const requestId = 'REQ' + Date.now();
    
    // Store request data
    const requestData = {
        requestId: requestId,
        userId: userData.email,
        userName: userData.name,
        city: userData.city,
        bloodGroup: userData.bloodGroup,
        organ: organNeeded,
        urgency: urgency,
        medicalDetails: medicalDetails,
        requestDate: new Date().toISOString(),
        status: 'pending',
        hospitalId: null,
        hospitalName: null,
        hospitalNotes: null,
        reviewedDate: null
    };
    
    localStorage.setItem('hasRequest', 'true');
    localStorage.setItem('requestData', JSON.stringify(requestData));
    
    // Add to global requests list for hospitals to see
    let allRequests = JSON.parse(localStorage.getItem('allRequests') || '[]');
    allRequests.push(requestData);
    localStorage.setItem('allRequests', JSON.stringify(allRequests));
    
    showNotification('Request submitted successfully!', 'success');
    closeRequestModal();
    
    // Update the display
    location.reload();
});

// Deactivate donor status
function deactivateDonor() {
    if (confirm('Are you sure you want to deactivate your donor registration?')) {
        localStorage.removeItem('isDonor');
        
        // Remove from global donors list
        let allDonors = JSON.parse(localStorage.getItem('allDonorRegistrations') || '[]');
        allDonors = allDonors.filter(d => d.userId !== userData.email);
        localStorage.setItem('allDonorRegistrations', JSON.stringify(allDonors));
        
        localStorage.removeItem('donorData');
        showNotification('Donor registration deactivated', 'success');
        location.reload();
    }
}