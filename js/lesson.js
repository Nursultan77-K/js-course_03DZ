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
