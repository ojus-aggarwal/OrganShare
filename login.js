// Check if already logged in
if (isLoggedIn()) {
    window.location.href = 'dashboard.html';
}

// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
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
    
    // For demo purposes, accept any valid email/password
    // In a real app, this would verify against a backend
    const userData = {
        email: email,
        name: 'Ojus Aggarwal',
        city: 'Patiala',
        bloodGroup: 'AB+',
        phone: '7988205761'
    };
    
    // Store user data
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userData', JSON.stringify(userData));
    
    showNotification('Login successful!', 'success');
    
    // Redirect to dashboard after a short delay
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
});