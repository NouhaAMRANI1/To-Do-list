const input    = document.getElementById('task-input');
const addBtn   = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', addTask);

input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const text = input.value.trim();

  if (text === '') return;

  const li = document.createElement('li');
  li.classList.add('task-item');

  li.innerHTML = `
    <span class="task-text">${text}</span>
    <button class="delete-btn">🗑️</button>
  `;

  li.querySelector('.task-text').addEventListener('click', function() {
    li.classList.toggle('done');
  });

  li.querySelector('.delete-btn').addEventListener('click', function() {
    li.remove();
  });

  taskList.appendChild(li);

  input.value = '';
}
