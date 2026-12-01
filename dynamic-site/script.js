// 1. Приветствие по времени суток

const hour = new Date().getHours();

let hello = "Добрый день!";

if (hour < 6) hello = "Доброй ночи!";

else if (hour < 12) hello = "Доброе утро!";

else if (hour >= 18) hello = "Добрый вечер!";

document.getElementById("greeting").textContent = hello;



// 2. Часы, обновляются каждую секунду

function updateClock() {

  document.getElementById("clock").textContent =

    "Сейчас: " + new Date().toLocaleString("ru-RU");

}

updateClock();

setInterval(updateClock, 1000);



// 3. Счетчик

let count = 0;

const countEl = document.getElementById("count");

document.getElementById("plus").onclick = () => { count++; countEl.textContent = count; };

document.getElementById("minus").onclick = () => { count--; countEl.textContent = count; };

document.getElementById("reset").onclick = () => { count = 0; countEl.textContent = count; };



// 4. Список дел (сохраняется в браузере)

let tasks = [];

try { tasks = JSON.parse(localStorage.getItem("tasks")) || []; } catch (e) { tasks = []; }



function render() {

  const list = document.getElementById("taskList");

  list.innerHTML = "";

  tasks.forEach((t, i) => {

    const li = document.createElement("li");

    if (t.done) li.className = "done";

    const span = document.createElement("span");

    span.textContent = t.text;

    span.style.cursor = "pointer";

    span.onclick = () => { tasks[i].done = !tasks[i].done; save(); };

    const del = document.createElement("button");

    del.textContent = "Удалить";

    del.onclick = () => { tasks.splice(i, 1); save(); };

    li.append(span, del);

    list.appendChild(li);

  });

}



function save() {

  localStorage.setItem("tasks", JSON.stringify(tasks));

  render();

}



document.getElementById("addTask").onclick = () => {

  const input = document.getElementById("taskInput");

  if (input.value.trim() === "") return;

  tasks.push({ text: input.value.trim(), done: false });

  input.value = "";

  save();

};



render();