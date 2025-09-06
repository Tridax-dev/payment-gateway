document.addEventListener('DOMContentLoaded', () => {
    const userNameElement = document.getElementById('userName');
    const userEmailElement = document.getElementById('userEmail');
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name') || 'User';
    const email = params.get('email') || 'your email';
    if (userNameElement) {
        userNameElement.textContent = decodeURIComponent(name);
    }
    if (userEmailElement) {
        userEmailElement.textContent = decodeURIComponent(email);
    }
});
export {};
//# sourceMappingURL=sucess.js.map