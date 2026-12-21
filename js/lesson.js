const phoneInput = document.querySelector('#phone_input');
const phoneBtn = document.querySelector('#phone_button');
const phoneResult = document.querySelector('#phone_result');

const regex = /^\+996 \d{3} \d{2}-\d{2}-\d{2}$/;

phoneBtn.addEventListener('click', () => {
  if (regex.test(phoneInput.value)) {
    phoneResult.style.color = 'green';
    phoneResult.textContent = 'OK';
  } else {
    phoneResult.style.color = 'red';
    phoneResult.textContent = 'NOT OK';
  }
});

const contents = document.querySelectorAll('.tab_content_block');
const buttons = document.querySelectorAll('.tab_content_item');

if (contents.length > 0 && buttons.length > 0) {
  let activeIndex = 0;

  const showTab = (index) => {
    contents.forEach((content, i) => {
      content.style.display = i === index ? 'flex' : 'none';
    });

    buttons.forEach((button, i) => {
      button.classList.toggle('tab_content_item_active', i === index);
    });

    activeIndex = index;
  };

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      showTab(index);
    });
  });

  showTab(activeIndex);

  const timer = setInterval(() => {
    showTab((activeIndex + 1) % buttons.length);
  }, 3000);
}

const prevBtn = document.querySelector('#btn-prev');
const nextBtn = document.querySelector('#btn-next');
const card = document.querySelector('.card');

let todos = [];
let currentIndex = 0;

const getTodos = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    todos = await response.json();
    showTodo();
  } catch (error) {
    console.log(' Ошибка:', error);
  }
};

function showTodo() {
  card.innerHTML = '';
  const todo = todos[currentIndex];
  Object.entries(todo).forEach(([key, value]) => {
    const p = document.createElement('p');
    p.textContent = `${key}: ${value}`;
    card.append(p);
  });
}

prevBtn.onclick = () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = todos.length - 1;
  }
  showTodo();
};

nextBtn.onclick = () => {
  currentIndex++;
  if (currentIndex >= todos.length) {
    currentIndex = 0;
  }
  showTodo();
};

getTodos();
