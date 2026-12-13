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

const square = document.querySelector('.child_block');

let position = 0;

const moveSquare = () => {
  if (position < 450) {
    position++;
    square.style.left = position + 'px';
    setTimeout(moveSquare, 1);
  } else {
    moveAround();
  }
};

//Домашнее Задание 2
let x = 450;
let y = 0;
let direction = 0;

const moveAround = () => {
  const parent = square.parentElement;

  const maxRight = parent.clientWidth - square.offsetWidth;
  const maxBottom = parent.clientHeight - square.offsetHeight;
  if (direction === 0) {
    y++;
    square.style.top = y + 'px';
    if (y >= maxBottom) direction = 1;
  } else if (direction === 1) {
    x--;
    square.style.left = x + 'px';
    if (x <= 0) direction = 2;
  } else if (direction === 2) {
    y--;
    square.style.top = y + 'px';
    if (y <= 0) direction = 3;
  } else {
    x++;
    square.style.left = x + 'px';
    if (x >= maxRight) direction = 0;
  }
  setTimeout(moveAround, 1);
};
moveSquare();

const timer = document.querySelector('#seconds');
const start = document.querySelector('#start');
const stop = document.querySelector('#stop');
const reset = document.querySelector('#reset');

let count = 0;
let interval = null;

start.addEventListener('click', () => {
  if (interval === null) {
    interval = setInterval(() => {
      count++;
      timer.textContent = count;
    }, 1000);
  }
});

stop.addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
});

reset.addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
  count = 0;
  timer.textContent = count;
})