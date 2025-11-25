// Check if already logged in
if (isLoggedIn()) {
    window.location.href = 'dashboard.html';
}

// Handle registration form submission
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const phone = document.getElementById('phone').value.trim();
    const city = document.getElementById('city').value.trim();
    const bloodGroup = document.getElementById('bloodGroup').value;
    
    // Validate name
    if (name.length < 2) {
        showNotification('Name must be at least 2 characters', 'error');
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
    
    // Validate blood group
    if (!bloodGroup) {
        showNotification('Please select your blood group', 'error');
        return;
    }
    
    // Create user data object
    const userData = {
        name: name,
        email: email,
        phone: phone,
        city: city,
        bloodGroup: bloodGroup
    };
    
    // Store user data
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userData', JSON.stringify(userData));
    
    showNotification('Registration successful!', 'success');
    
    // Redirect to dashboard after a short delay
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
});