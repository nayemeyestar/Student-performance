// --- WARNING: This is for DEMONSTRATION ONLY. DO NOT USE IN PRODUCTION. ---

function authenticateUser() {
    const userId = document.getElementById('id').value.trim();
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    // Simple password check for demonstration
    if (password !== '1234') {
        errorMessage.textContent = 'Invalid ID or Password.';
        return;
    }

    let targetPage = '';

    // Determine role based on ID prefix
    if (userId.startsWith('S') || userId.startsWith('202')) {
        targetPage = 'student-dashboard.html';
    } else if (userId.startsWith('T') || userId.startsWith('D')) {
        targetPage = 'teacher-dashboard.html';
    } else if (userId.startsWith('A')) {
        targetPage = 'admin-dashboard.html';
    } else {
        errorMessage.textContent = 'User ID format not recognized. Try S-ID, T-ID, or A-ID.';
        return;
    }

    // Successful login: redirect to the determined dashboard
    window.location.href = targetPage;
}