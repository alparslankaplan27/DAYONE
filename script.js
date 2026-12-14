const dateElement = document.querySelector('#todayDate');
const greetingElement = document.querySelector('#greeting');
const taskList = document.querySelector('#taskList');
const addTaskButton = document.querySelector('#addTask');

const now = new Date();
const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  month: 'long',
  day: 'numeric'
});

dateElement.textContent = dateFormatter.format(now).toUpper
  ? dateFormatter.format(now).toUpperCase()
  : dateFormatter.format(now);

const hour = now.getHours();
greetingElement.textContent = hour < 12
  ? 'Good morning'
  : hour < 18
    ? 'Good afternoon'
    : 'Good evening';

function updateProgress() {
  const tasks = [...taskList.querySelectorAll('[data-task]')];
  const completed = tasks.filter(task => task.classList.contains('completed')).length;
  const total = tasks.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  document.querySelector('#completedCount').textContent = completed;
  document.querySelector('#totalCount').textContent = total;
  document.querySelector('#progressPercent').textContent = `${percent}%`;
  document.querySelector('.progress-ring').style.setProperty('--progress', percent);

  const message = document.querySelector('#progressMessage');
  message.textContent = percent === 100
    ? 'Everything is complete.'
    : percent >= 60
      ? "You're building momentum."
      : 'One step at a time.';
}

function toggleTask(task) {
  const isCompleted = task.classList.toggle('completed');
  const button = task.querySelector('.check-button');
  button.setAttribute('aria-pressed', String(isCompleted));

  const title = task.querySelector('h3').textContent;
  button.setAttribute('aria-label', `${isCompleted ? 'Mark' : 'Mark'} ${title} ${isCompleted ? 'incomplete' : 'complete'}`);

  if (isCompleted && !button.querySelector('svg')) {
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
  } else if (!isCompleted) {
    button.innerHTML = '';
  }

  updateProgress();
}

taskList.addEventListener('click', event => {
  const button = event.target.closest('.check-button');
  if (!button) return;
  toggleTask(button.closest('[data-task]'));
});

addTaskButton.addEventListener('click', () => {
  const title = window.prompt('What would you like to accomplish?');
  if (!title || !title.trim()) return;

  const task = document.createElement('article');
  task.className = 'task-item';
  task.dataset.task = '';
  task.innerHTML = `
    <button class="check-button" type="button" aria-label="Mark ${title.trim()} complete" aria-pressed="false"></button>
    <div class="task-copy"><h3></h3><p>New task</p></div>
  `;
  task.querySelector('h3').textContent = title.trim();
  taskList.appendChild(task);
  updateProgress();
});

updateProgress();
