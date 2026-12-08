// Задание 1.1
const gmailInput = document.querySelector('#gmail_input');
const gmailBtn = document.querySelector('#gmail_button');
const gmailResult = document.querySelector('#gmail_result');

const regex = /^[^\s@]+@gmail+\.com+$/;

gmailBtn.addEventListener('click', () => {
  if (regex.test(gmailInput.value)) {
    gmailResult.style.color = 'green';
    gmailResult.textContent = 'OK';
  } else {
    gmailResult.style.color = 'red';
    gmailResult.textContent = 'NOT OK';
  }
});

// Задание 1.2

const childBlock = document.querySelector('.child_block');

let position = 0;

const moveSquare = () => {
  if (position < 450) {
    position += 1;
    childBlock.style.left = position + 'px';
    setTimeout(moveSquare, 10);
  }
}
moveSquare();