document.addEventListener('DOMContentLoaded', () => {
    const otpInputs = document.querySelectorAll('.otp-box');
    const timerDisplay = document.getElementById('timer');
    const resendLink = document.getElementById('resend');
    const verifyBtn = document.getElementById('verifyBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    if (otpInputs.length === 0) {
        console.error('No OTP input elements found with class .otp-box');
        alert('Error: OTP inputs not found. Please check the page structure.');
        window.location.href = 'payment.html';
        return;
    }
    if (otpInputs.length !== 4) {
        console.warn(`Expected 4 OTP inputs, found ${otpInputs.length}`);
    }
    const correctOtp = localStorage.getItem('paymentOtp');
    const fullName = localStorage.getItem('paymentName');
    const email = localStorage.getItem('paymentEmail');
    if (!correctOtp || !fullName || !email) {
        alert('No OTP found. Please start the payment process again.');
        window.location.href = 'payment.html';
        return;
    }
    let timeLeft = 59;
    let timer = setInterval(() => {
        timeLeft--;
        if (timerDisplay) {
            timerDisplay.textContent = `Remaining time: 00:${timeLeft < 10 ? '0' + timeLeft : timeLeft}`;
        }
        if (timeLeft <= 0) {
            clearInterval(timer);
            if (timerDisplay) {
                timerDisplay.textContent = 'Time expired';
                timerDisplay.style.color = 'red';
            }
            if (resendLink) {
                resendLink.style.color = '#007bff';
                resendLink.style.pointerEvents = 'auto';
                resendLink.style.opacity = '1';
            }
            otpInputs.forEach((input) => (input.disabled = true));
            if (verifyBtn)
                verifyBtn.disabled = true;
            localStorage.removeItem('paymentOtp');
        }
    }, 1000);
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', () => {
            if (input.value && !/^\d$/.test(input.value)) {
                input.value = '';
                return;
            }
            if (input.value.length > 1) {
                input.value = input.value.slice(0, 1);
            }
            if (input.value.length === 1 && index < otpInputs.length - 1) {
                const nextInput = otpInputs[index + 1];
                if (nextInput) {
                    nextInput.focus();
                }
                else {
                    console.error(`Next input at index ${index + 1} is undefined`);
                }
            }
            const allFilled = Array.from(otpInputs).every((inp) => inp.value.length === 1);
            if (verifyBtn)
                verifyBtn.disabled = !allFilled;
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !input.value && index > 0) {
                const prevInput = otpInputs[index - 1];
                if (prevInput) {
                    prevInput.focus();
                }
                else {
                    console.error(`Previous input at index ${index - 1} is undefined`);
                }
            }
            else if (e.key === 'Backspace' && !input.value && index === 0) {
                input.blur();
            }
        });
        input.addEventListener('paste', (e) => {
            var _a;
            e.preventDefault();
            const pastedData = ((_a = e.clipboardData) === null || _a === void 0 ? void 0 : _a.getData('text')) || '';
            if (/^\d{4}$/.test(pastedData)) {
                const digits = pastedData.split('');
                otpInputs.forEach((inp, i) => {
                    inp.value = digits[i] || '';
                });
                if (verifyBtn)
                    verifyBtn.disabled = false;
                const lastInput = otpInputs[otpInputs.length - 1];
                if (lastInput)
                    lastInput.focus();
            }
        });
    });
    verifyBtn.addEventListener('click', () => {
        const enteredOtp = Array.from(otpInputs)
            .map((input) => input.value)
            .join('');
        if (enteredOtp === correctOtp) {
            alert('OTP Verified Successfully!');
            localStorage.removeItem('paymentOtp');
            localStorage.removeItem('paymentName');
            localStorage.removeItem('paymentEmail');
            window.location.href = `sucess.html?name=${encodeURIComponent(fullName)}&email=${encodeURIComponent(email)}`;
        }
        else {
            alert('Invalid OTP');
            otpInputs.forEach((input) => (input.value = ''));
            if (otpInputs[0])
                otpInputs[0].focus();
            if (verifyBtn)
                verifyBtn.disabled = true;
        }
    });
    cancelBtn.addEventListener('click', () => {
        localStorage.removeItem('paymentOtp');
        localStorage.removeItem('paymentName');
        localStorage.removeItem('paymentEmail');
        window.location.href = 'payment.html';
    });
    resendLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (timeLeft <= 0) {
            const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
            localStorage.setItem('paymentOtp', newOtp);
            alert(`New OTP is ${newOtp}`);
            window.location.reload();
        }
    });
    if (resendLink) {
        resendLink.style.color = '#ccc';
        resendLink.style.pointerEvents = 'none';
        resendLink.style.opacity = '0.5';
    }
    if (otpInputs[0])
        otpInputs[0].focus();
});
export {};
//# sourceMappingURL=otp.js.map