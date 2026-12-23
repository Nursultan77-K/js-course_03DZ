// // Задание 1.1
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

// // Задание 1.2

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

// //Домашнее Задание 2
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
});

// // Домашнее задание 3

const delay = (value, ms, shouldFail = false) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail
        ? reject(new Error(`Ошибка при обработке: ${value}`))
        : resolve(value);
    }, ms);
  });
};

const task1 = () => {
  delay(1, 500)
    .then((res1) => {
      console.log('Шаг 1:', res1);
      return delay(res1 + 1, 500, true);
    })
    .then((res2) => {
      console.log('Шаг 2:', res2);
      return delay(res2 + 1, 500);
    })
    .then((res3) => {
      console.log('Шаг 3:', res3);
    })
    .catch((error) => {
      console.error('Перехвачена ошибка:', error.message);
    })
    .finally(() => {
      console.log('Цепочка завершена (finally сработал)');
    });
};

// //  Переписанная задача 1 через async/await
const task2PartA = async () => {
  try {
    const res1 = await delay(1, 500);
    console.log('Шаг 1:', res1);

    const res2 = await delay(res1 + 1, 500, true);
    console.log('Шаг 2:', res2);

    const res3 = await delay(res2 + 1, 500);
    console.log('Шаг 3:', res3);
  } catch (err) {
    console.error('Перехвачена ошибка:', err.message);
  } finally {
    console.log('Блок try/catch завершен (finally сработал)');
  }
};
task2PartA();

// //  Последовательная обработка массива с индивидуальным try/catch
const task2PartB = async () => {
  const items = [10, 20, 30, 40];
  const results = [];

  for (const item of items) {
    try {
      const shouldFail = Math.random() > 0.7;
      const value = await delay(item, 500, shouldFail);
      results.push([value, null]);
    } catch (error) {
      results.push([null, error.message]);
    }
  }

  console.log('Итоговый массив [value, error]:', results);
};
task2PartB();

// // Параллельные методы Promise
const task3 = async () => {
  const tasks = [
    delay('Задача 1', 300),
    delay('Задача 2', 500, true),
    delay('Задача 3', 700),
    delay('Задача 4', 900),
  ];

//   // Promise.all
  try {
    const resAll = await Promise.all(tasks);
    console.log('Promise.all:', resAll);
  } catch (error) {
    console.error('Promise.all ошибка:', error.message);
  }

//   // Promise.allSettled
  const settled = await Promise.allSettled(tasks);
  const succeeded = settled
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);
  const failed = settled
    .filter((r) => r.status === 'rejected')
    .map((r) => r.reason.message);
  console.log('Succeeded:', succeeded);
  console.log('Failed:', failed);

//   // Promise.race
  try {
    const raceWinner = await Promise.race([
      delay('Полезный результат', 2000),
      delay('Таймаут', 500, true),
    ]);
    console.log('Race победитель:', raceWinner);
  } catch (error) {
    console.error('Race ошибка:', error.message);
  }
};

const runAll = async () => {
  await task1();
  await task3();
};
runAll();

const charactersList = document.querySelector('.characters-list');

const getCharacters = async () => {
  try {
    const response = await fetch('../js/characters.json');
    const data = await response.json();
    data.forEach((person) => {
      const card = document.createElement('div');
      card.classList.add('character-card');
      const photo = document.createElement('div');
      photo.classList.add('character-photo');

      const img = document.createElement('img');
      img.src = person.person_photo;
      img.alt = person.name;

      const name = document.createElement('h3');
      name.textContent = person.name;

      const actor = document.createElement('h4');
      actor.textContent = person.actor;
      actor.style.color = 'green';

      const description = document.createElement('p');
      description.textContent = person.description;
      description.style.color = 'gray';

      photo.append(img);

      card.append(photo, name, actor, description);
      charactersList.append(card);
    });
  } catch (error) {
    console.log(error);
  }
};
getCharacters();

fetch('../js/bio.json')
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log('Ошибка:', error);
  });

// Домашнее Задание №5
const form = document.querySelector('#homeworkForm');
const checkbox = document.querySelector('#agree');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!checkbox.checked) {
    alert('Подтвердите согласие!');
    return;
  }

  const formData = new FormData(form);

  const userData = {
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    age: formData.get('age'),
    gender: formData.get('gender'),
  };

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error('Ошибка JSON-запроса!');
    }

    const data = await response.json();

    console.log('JSON:', data);

    const response2 = await fetch(
      'https://jsonplaceholder.typicode.com/posts',
      {
        method: 'POST',
        body: new FormData(form),
      },
    );

    if (!response2.ok) {
      throw new Error('Ошибка FormData-запроса!');
    }

    const data2 = await response2.json();

    console.log('FormData:', data2);

    alert('Данные успешно отправлены!');
  } catch (error) {
    console.log('Произошла ошибка:', error);
    alert('Не удалось отправить данные!');
  }
});
