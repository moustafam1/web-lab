// GU Cafe: solution

// Task 1: Dark mode
const theme = document.getElementById('theme');
theme.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
});

// Task 2: Add to order (one listener on #menu)
const menu  = document.getElementById('menu');
const badge = document.getElementById('badge');
let count = 0;

menu.addEventListener('click', e => {
  const btn = e.target.closest('.add');
  if (!btn) return;                       // clicked somewhere else
  count++;
  badge.textContent = `Order: ${count}`;
  console.log(btn.closest('.item').dataset.name);
});

// Task 3: Live search
const search = document.getElementById('search');
search.addEventListener('input', () => {
  const term = search.value.toLowerCase();
  document.querySelectorAll('.item').forEach(item => {
    item.hidden = !item.dataset.name.toLowerCase().includes(term);
  });
});

// Task 4: Check the form
const form = document.getElementById('order-form');
const msg  = document.getElementById('msg');

form.addEventListener('submit', e => {
  e.preventDefault();                     // no page reload
  const data = new FormData(form);
  const name = data.get('name').trim();
  if (name === '') {
    msg.textContent = 'Please type your name';
    msg.className = 'error';
  } else {
    msg.textContent = `Thanks, ${name}! Pick up at ${data.get('time')}`;
    msg.className = 'ok';
  }
});
