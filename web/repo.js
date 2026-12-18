
export class LocalStorageRepo {
    constructor(key = "taskboard.tasks") {
        this.key = key;
    }

    find() {
        return JSON.parse(localStorage.getItem(this.key)) || [];
    }

    findOneBy(field, value) {
        return this.find().find(item => item[field] === value);
    }

    save(item) {
        const items = this.find();

        const newItem = {
            ...item,
            id: item.id || Date.now().toString()
        };

        items.push(newItem);

        localStorage.setItem(this.key, JSON.stringify(items));

        return newItem;
    }

    update(id, data) {
        const items = this.find();
        const index = items.findIndex(item => item.id === String(id));

        if (index === -1) {
            throw new Error("Item not found");
        }

        items[index] = { ...items[index], ...data };

        localStorage.setItem(this.key, JSON.stringify(items));

        return items[index];
    }

    delete(id) {
        const items = this.find();
        const filtered = items.filter(item => item.id !== String(id));

        if (items.length === filtered.length) {
            throw new Error("Item not found");
        }

        localStorage.setItem(this.key, JSON.stringify(filtered));
        return true;
    }
}

export class User {
    constructor(name, email, passwordHash) {
        this.id = Date.now().toString();
        this.name = name;
        this.email = email;
        this.passwordHash = passwordHash;
    }
}

export class Task {
    constructor(title, priority, userId, done = false) {
        this.id = Date.now().toString();
        this.title = title;
        this.priority = priority;
        this.done = done;
        this.createdAt = new Date().toISOString();
        this.userId = userId;
    }
}

export function tasksOf(userId) {
    const repo = new LocalStorageRepo("taskboard.tasks");

    return repo.find().filter(task => task.userId === userId);
}
