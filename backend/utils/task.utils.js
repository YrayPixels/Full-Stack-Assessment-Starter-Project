// Pure JavaScript task utilities (J1). None of these functions mutate their input.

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
