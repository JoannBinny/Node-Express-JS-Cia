// V8 is the engine that runs our JavaScript code directly.
// libuv handles things V8 can't, like file reading, using background threads.
// This means Node can start a file read and keep running other code
// without waiting, which is what makes it non-blocking.

const { saveTaskAsync } = require('./taskModule');
//task1
console.log("Task Logger Started");

//task2
const fs = require('fs');

fs.readFile('tasks.txt', 'utf8', (err, data) => {
  if (err) {
    console.log('Error reading file:', err.message);
    return;
  }
  console.log('File contents:', data);
});

console.log('This prints before the file contents');

//task4
function logTask(task) {
  const timestamp = new Date().toLocaleString();
  console.log(`[${timestamp}] ${task}`);
}

//task5
logTask("Task Logger Started");

const readline = require('readline');

const task = process.argv.slice(2).join(' ');
console.log("Task received:", task);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Save this task? (y/n) ', (answer) => {
  if (answer.toLowerCase() === 'y') {
    console.log('Task saved.');
  } else {
    console.log('Task discarded.');
  }
  rl.close();
});

//task8
function saveTaskCallback(task, callback) {
  fs.appendFile('tasks.txt', task + '\n', (err) => {
    if (err) {
      callback(err);
    } else {
      callback(null);
    }
  });
}

saveTaskCallback("Buy groceries", (err) => {
  if (err) {
    console.log("Failed to save task:", err.message);
  } else {
    console.log("Task saved successfully.");
  }
});

//task 11
const fsPromises = require('fs').promises;




saveTaskAsync("Buy groceries");

/*//task9
let taskCount = 0;

setTimeout(() => {
  console.log("Reminder: review your tasks");
}, 5000);

const interval = setInterval(() => {
  console.log("Tasks logged so far:", taskCount);
}, 3000);

setTimeout(() => {
  clearInterval(interval);
  console.log("Stopped tracking task count.");
}, 15000);*/


//task13
console.log("Sync log");

setTimeout(() => {
  console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise callback");
});
