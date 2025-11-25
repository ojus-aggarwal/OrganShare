// Check if hospital is already logged in
if (localStorage.getItem('isHospitalLoggedIn') === 'true') {
    window.location.href = 'hospital-dashboard.html';
}

// Handle hospital login form submission
document.getElementById('hospitalLoginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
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
    
    // Get all hospitals
    const hospitals = JSON.parse(localStorage.getItem('allHospitals') || '[]');
    
    // Find hospital with matching email
    const hospital = hospitals.find(h => h.email === email);
    
    if (!hospital) {
        showNotification('Hospital not found. Please register first.', 'error');
        return;
    }
    
    // In a real application, we would verify the password
    // For demo purposes, we'll accept any password for registered hospitals
    
    // Store hospital session data
    localStorage.setItem('isHospitalLoggedIn', 'true');
    localStorage.setItem('hospitalData', JSON.stringify(hospital));
    
    showNotification('Login successful!', 'success');
    
    // Redirect to hospital dashboard after a short delay
    setTimeout(() => {
        window.location.href = 'hospital-dashboard.html';
    }, 1000);
});