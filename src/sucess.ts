// success.ts

document.addEventListener('DOMContentLoaded', () => {
    const userNameElement = document.getElementById('userName') as HTMLSpanElement;
    const userEmailElement = document.getElementById('userEmail') as HTMLSpanElement;

    // Parse query parameters
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name') || 'User';
    const email = params.get('email') || 'your email';

    // Update DOM with decoded values
    if (userNameElement) {
        userNameElement.textContent = decodeURIComponent(name);
    }
    if (userEmailElement) {
        userEmailElement.textContent = decodeURIComponent(email);
    }
});