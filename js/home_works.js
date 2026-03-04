// Gmail validation
const gmailInput = document.getElementById('gmail_input');
const gmailButton = document.getElementById('gmail_button');
const gmailResult = document.getElementById('gmail_result');

const regExp = /^[^\s@]+@[^\s@]+\.com$/;

gmailButton.onclick = () => {
    if (regExp.test(gmailInput.value)) {
        gmailResult.textContent = 'OK, GOOD!';
        gmailResult.style.color = 'green';
    }else {
        gmailResult.textContent = 'NO, ERROR X(';
        gmailResult.style.color = 'red';
    }
}
// Move block
const parent = document.querySelector('.parent_block');
const box = document.querySelector('.child_block');
let position = 0;

function move() {
  const max = parent.clientWidth - box.clientWidth;

  if (position >= max) return;

  position += 5;
  box.style.left = `${position}px`;

  requestAnimationFrame(move);
}


move();