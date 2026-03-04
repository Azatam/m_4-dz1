// Phone number validate
const phoneInput = document.getElementById('phone_input');
const phoneButton = document.getElementById('phone_button');
const phoneResult = document.getElementById('phone_result');

const regExp = /^\+996 [25796]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
        phoneResult.textContent = 'OK, GOOD!';
        phoneResult.style.color = 'green';
    }else {
        phoneResult.textContent = 'NO, ERROR X(';
        phoneResult.style.color = 'red';
    }
}