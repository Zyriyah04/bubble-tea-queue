const queue = [];

function enqueueItem() {
  const input = document.getElementById('queueInput');
  const value = input.value.trim();

  if (!value) return;

  queue.push(value);
  input.value = '';
  displayQueue();
}

function dequeueItem() {
  if (queue.length > 0) {
    queue.shift();
  }
  displayQueue();
}

function displayQueue() {
  document.getElementById('queueDisplay').textContent = `Current Line: ${queue.join(', ')}`;
}