
import { withLogging, parseId, requireAuth } from "./middleware.js";
import { LocalStorageRepo } from "./repo.js";

export class ValidationError extends Error {
    constructor(errors) {
        super("Validation failed");
        this.name = "ValidationError";
        this.errors = errors;
    }
}

export class NotFoundError extends Error {
    constructor(message = "Task not found") {
        super(message);
        this.name = "NotFoundError";
    }
}

export class MemoryStorage {
    constructor() {
        this.tasks = [];
    }

    find() {
        return [...this.tasks];
    }

    save(item) {
        const newItem = {
            ...item,
            id: String(Date.now() + this.tasks.length)
        };

        this.tasks.push(newItem);
        return newItem;
    }

    update(id, data) {
        const index = this.tasks.findIndex(
            task => task.id === String(id)
        );

        if (index === -1) throw new NotFoundError();

        this.tasks[index] = { ...this.tasks[index], ...data };
        return this.tasks[index];
    }

    delete(id) {
        const oldLength = this.tasks.length;

        this.tasks = this.tasks.filter(
            task => task.id !== String(id)
        );

        if (oldLength === this.tasks.length) {
            throw new NotFoundError();
        }

        return true;
    }
}

export function validateTask(data) {
    const errors = {};

    if ("title" in data &&
        (typeof data.title !== "string" || data.title.trim().length < 3)) {
        errors.title = "Title must contain at least 3 characters";
    }

    if ("priority" in data &&
        !["low", "medium", "high"].includes(data.priority)) {
        errors.priority = "Invalid priority";
    }

    return {
        ok: Object.keys(errors).length === 0,
        errors
    };
}

export class TaskService {
    constructor(storage, settings = { maxTasks: 20 }) {
        this.storage = storage;
        this.settings = settings;

        this.getAll = withLogging(this.getAll.bind(this), "getAll");

        this.getById = withLogging(this.getById.bind(this), "getById");

        this.add = withLogging(
            requireAuth(this.add.bind(this)),
            "add"
        );

        this.update = withLogging(
            requireAuth(this.update.bind(this)),
            "update"
        );

        this.remove = withLogging(
            requireAuth(this.remove.bind(this)),
            "remove"
        );
    }

    getAll() {
        return this.storage.find();
    }

    getById(id) {
        id = parseId(id);

        const task = this.storage.find().find(
            item => Number(item.id) === id
        );

        if (!task) throw new NotFoundError();

        return task;
    }

    add(data) {
        const validation = validateTask(data);

        if (!validation.ok) {
            throw new ValidationError(validation.errors);
        }

        if (this.storage.find().length >= this.settings.maxTasks) {
            throw new Error("Maximum task limit reached");
        }

        return this.storage.save({
            title: data.title.trim(),
            priority: data.priority,
            done: false,
            createdAt: new Date().toISOString(),
            userId: JSON.parse(
                localStorage.getItem("taskboard.token")
            ).userId
        });
    }

    update(id, data) {
        id = parseId(id);

        const validation = validateTask(data);

        if (!validation.ok) {
            throw new ValidationError(validation.errors);
        }

        const existing = this.storage.find().find(
            item => Number(item.id) === id
        );

        if (!existing) throw new NotFoundError();

        return this.storage.update(id, data);
    }

    remove(id) {
        id = parseId(id);
        return this.storage.delete(id);
    }
}

export async function loadSeed(service, path = "./tasks.json") {
    if (service.storage.find().length === 0) {
        const response = await fetch(path);

        if (!response.ok) {
            throw new Error("Could not load tasks.json");
        }

        const data = await response.json();

        data.forEach(task => {
            service.storage.save(task);
        });
    }

    return service.getAll();
}

export const taskService = new TaskService(
    new LocalStorageRepo("taskboard.tasks"),
    { maxTasks: 20 }
);
