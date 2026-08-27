










const fsPromises = require('fs').promises;

function saveTaskPromise(task) {
  return fsPromises.appendFile('tasks.txt', task + '\n');
}

async function saveTaskAsync(task) {
  try {
    await saveTaskPromise(task);
    console.log("Task saved:", task);
  } catch (err) {
    console.log("Error saving task:", err.message);
  }
}

module.exports = { saveTaskPromise, saveTaskAsync };