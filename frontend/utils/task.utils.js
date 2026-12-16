
const API_URL = import.meta.env.REACT_APP_API_URL;


const createTask = async (url, title, description, priority) => {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: title.trim(),
            description: description.trim() || null,
            priority,
        }),
    });
    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Failed to create task (${res.status})`);
    }
}

const completeTask = async (url, task) => {
    const res = await fetch(`${url}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: task.title,
            description: task.description,
            status: 'completed',
            priority: task.priority,
        }),
    });
    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Failed to update task (${res.status})`);
    }
}

const updateTask = async (task) => {

}

const deleteTask = async (url, task) => {
    console.log('Deleting task:', task);
    console.log(API_URL);
    const res = await fetch(`${url}/${task.id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`Failed to delete task (${res.status})`);

}


export { createTask, completeTask, updateTask, deleteTask };