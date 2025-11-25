// Check if hospital is already logged in
if (localStorage.getItem('isHospitalLoggedIn') === 'true') {
    window.location.href = 'hospital-dashboard.html';
}

// Handle hospital registration form submission
document.getElementById('hospitalRegisterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const hospitalName = document.getElementById('hospitalName').value.trim();
    const registrationNumber = document.getElementById('registrationNumber').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const phone = document.getElementById('phone').value.trim();
    const city = document.getElementById('city').value.trim();
    const address = document.getElementById('address').value.trim();
    
    // Get selected facilities
    const checkboxes = document.querySelectorAll('input[name="facilities"]:checked');
    const facilities = Array.from(checkboxes).map(cb => cb.value);
    
    // Validate hospital name
    if (hospitalName.length < 3) {
        showNotification('Hospital name must be at least 3 characters', 'error');
        return;
    }
    
    // Validate registration number
    if (registrationNumber.length < 5) {
        showNotification('Registration number must be at least 5 characters', 'error');
        return;
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Validate password
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Validate phone
    if (!validatePhone(phone)) {
        showNotification('Please enter a valid 10-digit phone number', 'error');
        return;
    }
    
    // Validate city
    if (city.length < 2) {
        showNotification('Please enter a valid city name', 'error');
        return;
    }
    
    // Validate address
    if (address.length < 10) {
        showNotification('Please enter a complete address', 'error');
        return;
    }
    
    // Validate facilities
    if (facilities.length === 0) {
        showNotification('Please select at least one facility', 'error');
        return;
    }
    
    // Create hospital data object
    const hospitalData = {
        id: 'H' + Date.now(),
        hospitalName: hospitalName,
        registrationNumber: registrationNumber,
        email: email,
        phone: phone,
        city: city,
        address: address,
        facilities: facilities,
        registeredDate: new Date().toISOString(),
        status: 'active'
    };
    
    // Get existing hospitals
    let hospitals = JSON.parse(localStorage.getItem('allHospitals') || '[]');
    
    // Check if hospital already exists
    const existingHospital = hospitals.find(h => h.email === email || h.registrationNumber === registrationNumber);
    if (existingHospital) {
        showNotification('Hospital with this email or registration number already exists', 'error');
        return;
    }
    
    // Add new hospital
    hospitals.push(hospitalData);
    localStorage.setItem('allHospitals', JSON.stringify(hospitals));
    
    // Store hospital session data
    localStorage.setItem('isHospitalLoggedIn', 'true');
    localStorage.setItem('hospitalData', JSON.stringify(hospitalData));
    
    showNotification('Hospital registered successfully!', 'success');
    
    // Redirect to hospital dashboard after a short delay
    setTimeout(() => {
        window.location.href = 'hospital-dashboard.html';
    }, 1000);
});