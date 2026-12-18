
import Badge from "./Badge";
import styles from "./TaskItem.module.css";

function TaskItem({ id, title, priority, done, onToggle, onDelete }) {
    return (
        <div className={styles.task}>
            <div>
                <span
                    className={done ? styles.done : ""}
                    onClick={() => onToggle(id)}
                >
                    {title}
                </span>

                <div className="mt-2">
                    <Badge priority={priority} />
                </div>
            </div>

            <div>
                <span>{done ? "Completed" : "Pending"}</span>

                <button
                    className="btn btn-danger btn-sm ms-3"
                    onClick={() => onDelete(id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskItem;
