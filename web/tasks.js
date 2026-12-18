
export const tasks = [
    { title: "Study JavaScript", priority: "high", done: false },
    { title: "Complete Assignment", priority: "high", done: false },
    { title: "Read Book", priority: "low", done: true },
    { title: "Practice React", priority: "medium", done: false },
    { title: "Revise HTML", priority: "low", done: true },
    { title: "Learn CSS", priority: "medium", done: false }
];

// Hoisting examples:
// console.log(a) before var declaration prints undefined because var is hoisted.
// console.log(b) before let declaration gives ReferenceError because let is in temporal dead zone.

export function countByPriority(tasks) {
    const count = {
        low: 0,
        medium: 0,
        high: 0
    };

    for (let task of tasks) {
        count[task.priority]++;
    }

    return count;
}

export function pendingTitles(tasks) {
    return tasks
        .filter(task => !task.done)
        .map(task => task.title);
}

export class Task {
    constructor(title, priority, done = false) {
        this.title = title;
        this.priority = priority;
        this.done = done;
    }

    toString() {
        return `${this.title} - ${this.priority}`;
    }
}

export const showTask = task => task.title;

export function getTaskDetails({ title, priority }) {
    return `${title} has ${priority} priority`;
}

export function addTask(tasks, newTask) {
    return [...tasks, newTask];
}

export function sum(...nums) {
    return nums.reduce((total, num) => total + num, 0);
}

export function taskStatus(task) {
    return task.done ? "Completed" : "Pending";
}

export function loadWithCallback(cb) {
    setTimeout(() => {
        cb(null, tasks);
    }, 1000);
}

export function loadWithPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (tasks.length > 0) {
                resolve(tasks);
            } else {
                reject(new Error("No tasks found"));
            }
        }, 1000);
    });
}

export async function loadWithAsync() {
    try {
        const result = await loadWithPromise();
        return result;
    } catch (error) {
        console.log(error.message);
        throw error;
    }
}

// Test the functions
console.log(countByPriority(tasks));
console.log(pendingTitles(tasks));
console.log(sum(10, 20, 30));
