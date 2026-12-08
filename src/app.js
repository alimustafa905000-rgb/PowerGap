import { buildPlan } from './scheduler.js';
import { parseOutages } from './input.js';
import { parseTime, formatTime } from './time.js';
import { loadTasks, saveTasks } from './storage.js';

const $ = (id) => document.getElementById(id);
let tasks = loadTasks();

function item(text) {
  const li = document.createElement('li');
  li.textContent = text;
  return li;
}

function render() {
  saveTasks(tasks);
  $('error').textContent = '';
  $('plan').replaceChildren();
  $('skipped').replaceChildren();
  $('tasks').replaceChildren(...tasks.map((task, index) => {
    const li = item(`${task.name} (${task.minutes} min)`);
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.onclick = () => { tasks.splice(index, 1); render(); };
    li.append(remove);
    return li;
  }));
  try {
    const settings = {
      dayStart: parseTime($('dayStart').value),
      dayEnd: parseTime($('dayEnd').value),
      capacity: Number($('capacity').value),
      routerBackup: $('routerBackup').checked,
    };
    const { planned, skipped } = buildPlan(tasks, parseOutages($('outages').value), settings);
    $('plan').replaceChildren(...planned.map((s) => item(`${formatTime(s.start)} to ${formatTime(s.end)}: ${s.task.name}`)));
    $('skipped').replaceChildren(...skipped.map((t) => item(`Could not fit: ${t.name}`)));
  } catch (error) {
    $('error').textContent = error.message;
  }
}

$('taskForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  try {
    const deadline = data.get('deadline').trim();
    tasks.push({
      name: data.get('name'),
      minutes: Number(data.get('minutes')),
      device: data.get('device'),
      priority: data.get('priority'),
      internet: data.has('internet'),
      deadline: deadline ? parseTime(deadline) : undefined,
    });
    event.target.reset();
    render();
  } catch (error) {
    $('error').textContent = error.message;
  }
});

for (const id of ['outages', 'dayStart', 'dayEnd', 'capacity', 'routerBackup']) {
  $(id).addEventListener('change', render);
}
render();
