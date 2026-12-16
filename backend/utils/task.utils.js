
//Fix the bug below and add a short comment explaining why it is incorrect.
// for the bug stated it received tasks and it 
// function getCompletedTasks(tasks) { return tasks.filter(task => task.status = "completed"); }
// The bug in the original function is that it uses a single equals sign (=) instead of a double equals sign (==) or triple equals sign (===) for comparison. The single equals sign is an assignment operator, which assigns the value "completed" to task.status instead of checking if task.status is equal to "completed". This will always return true and modify the original tasks array, leading to incorrect results.

export function getCompletedTasks(tasks) {
    return tasks.filter((task) => task.status === 'completed');
}

export function countPendingTasks(tasks) {
    return tasks.filter((task) => task.status === 'pending').length;
}

export function getHighPriorityTasks(tasks) {
    return tasks.filter((task) => task.priority === 'high');
}

// Returns a new array sorted alphabetically by title without mutating the input.
export function sortTasksByTitle(tasks) {
    return [...tasks].sort((a, b) => a.title.localeCompare(b.title));
}

export function summary(tasks) {
    const total = tasks.length;
    const completed = getCompletedTasks(tasks).length;
    const pending = countPendingTasks(tasks);
    return { total, completed, pending };
}
