// Check if hospital is logged in
if (localStorage.getItem('isHospitalLoggedIn') !== 'true') {
    window.location.href = 'hospital-login.html';
}

// Load hospital data
const hospitalData = JSON.parse(localStorage.getItem('hospitalData'));
if (hospitalData) {
    document.getElementById('hospitalName').textContent = hospitalData.hospitalName;
    document.getElementById('hospitalCity').textContent = hospitalData.city;
    document.getElementById('hospitalRegNo').textContent = hospitalData.registrationNumber;
}

let currentRequestId = null;

// Hospital logout function
function hospitalLogout() {
    localStorage.removeItem('isHospitalLoggedIn');
    localStorage.removeItem('hospitalData');
    window.location.href = 'index.html';
}

// Tab switching
function switchTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab
    event.target.classList.add('active');
    document.getElementById(tabName + 'Tab').classList.add('active');
    
    // Load data for the selected tab
    if (tabName === 'donors') loadDonors();
    if (tabName === 'requests') loadRequests();
    if (tabName === 'logs') loadLogs();
}

// Load all donors from the same city
function loadDonors() {
    const allDonors = getAllDonors();
    const cityDonors = allDonors.filter(donor => donor.city === hospitalData.city);
    
    const donorsList = document.getElementById('donorsList');
    
    if (cityDonors.length === 0) {
        donorsList.innerHTML = '<div class="empty-state">No new donors in your city</div>';
        document.getElementById('newDonorsCount').textContent = '0';
        return;
    }
    
    document.getElementById('newDonorsCount').textContent = cityDonors.length;
    
    donorsList.innerHTML = cityDonors.map(donor => `
        <div class="list-item">
            <div class="item-header">
                <div class="item-title">Donor ID: ${donor.userId}</div>
                <span class="badge badge-blue">${donor.city}</span>
            </div>
            <div class="item-details">
                <div class="detail-row">
                    <span class="detail-label">Blood Group:</span>
                    <span class="detail-value">${donor.bloodGroup}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Organs:</span>
                    <span class="detail-value">${donor.organs.join(', ')}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Emergency Contact:</span>
                    <span class="detail-value">${donor.emergencyContact}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Registered:</span>
                    <span class="detail-value">${new Date(donor.registeredDate).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load all organ requests for the city
function loadRequests() {
    const allRequests = getAllRequests();
    const cityRequests = allRequests.filter(req => req.city === hospitalData.city && req.status === 'pending');
    
    const requestsList = document.getElementById('requestsList');
    
    if (cityRequests.length === 0) {
        requestsList.innerHTML = '<div class="empty-state">No pending requests in your city</div>';
        return;
    }
    
    requestsList.innerHTML = cityRequests.map(request => `
        <div class="list-item">
            <div class="item-header">
                <div class="item-title">Request ID: ${request.requestId}</div>
                <div>
                    <span class="badge badge-${request.urgency === 'Critical' ? 'red' : request.urgency === 'High' ? 'orange' : 'yellow'}">${request.urgency}</span>
                    <span class="badge badge-gray">${request.status}</span>
                </div>
            </div>
            <div class="item-details">
                <div class="detail-row">
                    <span class="detail-label">Patient ID:</span>
                    <span class="detail-value">${request.userId}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Organ Needed:</span>
                    <span class="detail-value"><strong>${request.organ}</strong></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Blood Group:</span>
                    <span class="detail-value">${request.bloodGroup}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">City:</span>
                    <span class="detail-value">${request.city}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Medical Details:</span>
                    <span class="detail-value">${request.medicalDetails}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Requested:</span>
                    <span class="detail-value">${new Date(request.requestDate).toLocaleString()}</span>
                </div>
            </div>
            <div class="item-actions">
                <button class="btn btn-primary btn-sm" onclick="openReviewModal('${request.requestId}')">Review Request</button>
            </div>
        </div>
    `).join('');
}

// Load request logs
function loadLogs(filterStatus = 'all') {
    const allRequests = getAllRequests();
    let filteredRequests = allRequests.filter(req => req.city === hospitalData.city && req.hospitalId === hospitalData.id);
    
    if (filterStatus !== 'all') {
        filteredRequests = filteredRequests.filter(req => req.status === filterStatus);
    }
    
    // Sort by date (newest first)
    filteredRequests.sort((a, b) => new Date(b.reviewedDate || b.requestDate) - new Date(a.reviewedDate || a.requestDate));
    
    const logsList = document.getElementById('logsList');
    
    if (filteredRequests.length === 0) {
        logsList.innerHTML = '<div class="empty-state">No logs found</div>';
        return;
    }
    
    logsList.innerHTML = filteredRequests.map(request => `
        <div class="list-item">
            <div class="item-header">
                <div class="item-title">Request ID: ${request.requestId}</div>
                <span class="badge badge-${request.status === 'approved' ? 'green' : request.status === 'rejected' ? 'red' : 'gray'}">${request.status.toUpperCase()}</span>
            </div>
            <div class="item-details">
                <div class="detail-row">
                    <span class="detail-label">Patient ID:</span>
                    <span class="detail-value">${request.userId}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Organ:</span>
                    <span class="detail-value"><strong>${request.organ}</strong></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Blood Group:</span>
                    <span class="detail-value">${request.bloodGroup}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Urgency:</span>
                    <span class="detail-value">${request.urgency}</span>
                </div>
                ${request.hospitalNotes ? `
                <div class="detail-row">
                    <span class="detail-label">Hospital Notes:</span>
                    <span class="detail-value">${request.hospitalNotes}</span>
                </div>
                ` : ''}
                <div class="detail-row">
                    <span class="detail-label">Request Date:</span>
                    <span class="detail-value">${new Date(request.requestDate).toLocaleString()}</span>
                </div>
                ${request.reviewedDate ? `
                <div class="detail-row">
                    <span class="detail-label">Reviewed Date:</span>
                    <span class="detail-value">${new Date(request.reviewedDate).toLocaleString()}</span>
                </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Filter logs
function filterLogs(status) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    loadLogs(status);
}

// Open review modal
function openReviewModal(requestId) {
    currentRequestId = requestId;
    const allRequests = getAllRequests();
    const request = allRequests.find(req => req.requestId === requestId);
    
    if (!request) return;
    
    const requestDetails = document.getElementById('requestDetails');
    requestDetails.innerHTML = `
        <div class="detail-row">
            <span class="detail-label">Request ID:</span>
            <span class="detail-value">${request.requestId}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Patient ID:</span>
            <span class="detail-value">${request.userId}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Organ Needed:</span>
            <span class="detail-value"><strong>${request.organ}</strong></span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Blood Group:</span>
            <span class="detail-value">${request.bloodGroup}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Urgency Level:</span>
            <span class="badge badge-${request.urgency === 'Critical' ? 'red' : request.urgency === 'High' ? 'orange' : 'yellow'}">${request.urgency}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Medical Details:</span>
            <span class="detail-value">${request.medicalDetails}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Request Date:</span>
            <span class="detail-value">${new Date(request.requestDate).toLocaleString()}</span>
        </div>
    `;
    
    document.getElementById('hospitalNotes').value = '';
    document.getElementById('reviewModal').classList.add('active');
}

// Close review modal
function closeReviewModal() {
    document.getElementById('reviewModal').classList.remove('active');
    currentRequestId = null;
}

// Approve request
function approveRequest() {
    if (!currentRequestId) return;
    
    const hospitalNotes = document.getElementById('hospitalNotes').value.trim();
    
    updateRequestStatus(currentRequestId, 'approved', hospitalNotes);
    showNotification('Request approved successfully!', 'success');
    closeReviewModal();
    loadRequests();
    loadLogs();
    updateStatistics();
}

// Reject request
function rejectRequest() {
    if (!currentRequestId) return;
    
    const hospitalNotes = document.getElementById('hospitalNotes').value.trim();
    
    if (!hospitalNotes) {
        showNotification('Please provide a reason for rejection', 'error');
        return;
    }
    
    updateRequestStatus(currentRequestId, 'rejected', hospitalNotes);
    showNotification('Request rejected', 'success');
    closeReviewModal();
    loadRequests();
    loadLogs();
    updateStatistics();
}

// Update request status
function updateRequestStatus(requestId, status, notes) {
    const allRequests = getAllRequests();
    const requestIndex = allRequests.findIndex(req => req.requestId === requestId);
    
    if (requestIndex !== -1) {
        allRequests[requestIndex].status = status;
        allRequests[requestIndex].hospitalId = hospitalData.id;
        allRequests[requestIndex].hospitalName = hospitalData.hospitalName;
        allRequests[requestIndex].hospitalNotes = notes;
        allRequests[requestIndex].reviewedDate = new Date().toISOString();
        
        localStorage.setItem('allRequests', JSON.stringify(allRequests));
    }
}

// Get all donors from localStorage
function getAllDonors() {
    const allDonorsData = [];
    
    // This would typically come from a backend
    // For demo, we'll check if there are any stored donor registrations
    const storedDonors = JSON.parse(localStorage.getItem('allDonorRegistrations') || '[]');
    
    return storedDonors;
}

// Get all requests from localStorage
function getAllRequests() {
    return JSON.parse(localStorage.getItem('allRequests') || '[]');
}

// Update statistics
function updateStatistics() {
    const allDonors = getAllDonors();
    const cityDonors = allDonors.filter(donor => donor.city === hospitalData.city);
    
    const allRequests = getAllRequests();
    const cityRequests = allRequests.filter(req => req.city === hospitalData.city);
    
    const pending = cityRequests.filter(req => req.status === 'pending').length;
    const approved = cityRequests.filter(req => req.status === 'approved' && req.hospitalId === hospitalData.id).length;
    const rejected = cityRequests.filter(req => req.status === 'rejected' && req.hospitalId === hospitalData.id).length;
    
    document.getElementById('newDonorsCount').textContent = cityDonors.length;
    document.getElementById('pendingRequestsCount').textContent = pending;
    document.getElementById('approvedRequestsCount').textContent = approved;
    document.getElementById('rejectedRequestsCount').textContent = rejected;
    
    // Update notification badge
    document.getElementById('notificationBadge').textContent = pending;
}

// Refresh functions
function refreshDonors() {
    loadDonors();
    showNotification('Donors list refreshed', 'success');
}

function refreshRequests() {
    loadRequests();
    updateStatistics();
    showNotification('Requests list refreshed', 'success');
}

// Close modal when clicking outside
document.getElementById('reviewModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeReviewModal();
    }
});

// Initialize dashboard
loadDonors();
updateStatistics();