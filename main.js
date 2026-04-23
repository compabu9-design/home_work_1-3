const input = document.getElementById('input');
const addBtn = document.getElementById('add');
const list = document.getElementById('list');
const counter = document.getElementById('counter');

const allBtn = document.getElementById('all');
const activeBtn = document.getElementById('active');
const completedBtn = document.getElementById('completed');

const themeToggle = document.getElementById('themeToggle');
const bgToggle = document.getElementById('bgToggle');
const clickSound = document.getElementById('clickSound');

/* звук */
function playSound() {
  clickSound.currentTime = 0;
  clickSound.play();
}

/* данные */
let todos = JSON.parse(localStorage.getItem('todos')) || [];

/* фон */
let backgrounds = ['bg1','bg2','bg3'];
let currentBg = localStorage.getItem('bg') || 'bg1';
document.body.classList.add(currentBg);

bgToggle.onclick = () => {
  playSound();
  let i = backgrounds.indexOf(currentBg);
  i = (i + 1) % backgrounds.length;
  document.body.classList.remove(currentBg);
  currentBg = backgrounds[i];
  document.body.classList.add(currentBg);
  localStorage.setItem('bg', currentBg);
};

/* тема */
themeToggle.onclick = () => {
  playSound();
  document.body.classList.toggle('dark');
};

/* сохранить */
function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

/* счетчик */
function updateCounter() {
  const active = todos.filter(t => !t.completed).length;
  counter.textContent = "Осталось: " + active;
}

/* рендер */
function render() {
  list.innerHTML = '';

  todos.forEach((todo, i) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = todo.text;

    if (todo.completed) span.classList.add('do-list');

    span.onclick = () => {
      playSound();
      todos[i].completed = !todos[i].completed;
      save();
      render();
    };

    const actions = document.createElement('div');

    const del = document.createElement('button');
    del.textContent = '❌';
    del.onclick = () => {
      playSound();
      todos.splice(i,1);
      save();
      render();
    };

    const edit = document.createElement('button');
    edit.textContent = '✏️';
    edit.onclick = () => {
      let t = prompt('Редактировать', todo.text);
      if (t) {
        todos[i].text = t;
        save();
        render();
      }
    };

    actions.append(edit, del);
    li.append(span, actions);
    list.append(li);
  });

  updateCounter();
}

/* добавить */
addBtn.onclick = () => {
  if (!input.value.trim()) return;
  playSound();

  todos.push({text: input.value, completed: false});
  input.value = '';
  save();
  render();
};

/* фильтры */
allBtn.onclick = render;

activeBtn.onclick = () => {
  document.querySelectorAll('#list li').forEach((li,i)=>{
    li.classList.toggle('hidden', todos[i].completed);
  });
};

completedBtn.onclick = () => {
  document.querySelectorAll('#list li').forEach((li,i)=>{
    li.classList.toggle('hidden', !todos[i].completed);
  });
};

/* частицы */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*2,
    d: Math.random()*1
  });
}

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();

  particles.forEach(p=>{
    ctx.moveTo(p.x,p.y);
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
  });

  ctx.fill();

  particles.forEach(p=>{
    p.y += p.d;
    if(p.y > canvas.height){
      p.y = 0;
      p.x = Math.random()*canvas.width;
    }
  });
}

setInterval(draw, 33);

/* старт */
render();

