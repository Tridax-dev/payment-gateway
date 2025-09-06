function luhnValidate(cardNumber) {
    cardNumber = cardNumber.replace(/\D/g, '');
    if (cardNumber.length < 13 || cardNumber.length > 19) {
        return false;
    }
    let sum = 0;
    let isEven = false;
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber.charAt(i), 10);
        if (isEven) {
            digit *= 2;
            if (digit > 9)
                digit -= 9;
        }
        sum += digit;
        isEven = !isEven;
    }
    return sum % 10 === 0;
}
document.addEventListener('DOMContentLoaded', () => {
    console.log('payment.ts: DOMContentLoaded fired');
    const form = document.querySelector('form#paymentForm');
    if (!form) {
        console.error('Form element with id="paymentForm" not found');
        alert('Error: Payment form not found. Please check the page structure.');
        return;
    }
    console.log('payment.ts: Form found, attaching submit event listener');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fullNameInput = document.getElementById('fullName');
        const emailInput = document.getElementById('email');
        const cardNumberInput = document.getElementById('cardNumber');
        const expYearInput = document.getElementById('expYear');
        console.log('payment.ts: Input elements:', {
            fullName: document.getElementById('fullName'),
            email: document.getElementById('email'),
            cardNumber: document.getElementById('cardNumber'),
            expYear: document.getElementById('expYear')
        });
        if (!fullNameInput || !emailInput || !cardNumberInput || !expYearInput) {
            console.error('One or more input elements not found:', {
                fullName: !!fullNameInput,
                email: !!emailInput,
                cardNumber: !!cardNumberInput,
                expYear: !!expYearInput
            });
            alert('Error: One or more form fields are missing. Please check the page structure.');
            return;
        }
        const fullName = fullNameInput.value.trim();
        const email = emailInput.value.trim();
        const cardNumber = cardNumberInput.value.trim();
        const expYear = expYearInput.value.trim();
        if (!fullName || !email || !cardNumber || !expYear) {
            alert('Please fill all required fields with valid data.');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        const yearNum = parseInt(expYear, 10);
        if (luhnValidate(cardNumber) && !isNaN(yearNum) && yearNum >= 2025 && yearNum <= 2029) {
            const otp = Math.floor(1000 + Math.random() * 9000).toString();
            localStorage.setItem('paymentOtp', otp);
            localStorage.setItem('paymentName', fullName);
            localStorage.setItem('paymentEmail', email);
            alert(`Your OTP is ${otp}`);
            window.location.href = 'otp.html';
        }
        else {
            alert('Invalid card details: Check card number (must pass Luhn check) and expiration year (2025-2029).');
        }
    });
});
export {};
//# sourceMappingURL=payment.js.map