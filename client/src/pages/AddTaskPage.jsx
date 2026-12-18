
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import Card from "../components/Card";

import { addTask } from "../store/tasksSlice";
import { taskService } from "../services/taskService";

function AddTaskPage() {
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("low");
    const [error, setError] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();

        if (title.trim().length < 3) {
            setError("Title must contain at least 3 characters");
            return;
        }

        try {
            const task = taskService.add({
                title: title.trim(),
                priority
            });

            dispatch(addTask(task));

            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "600px" }}>

            <Card>
                <h2>Add New Task</h2>

                <form onSubmit={handleSubmit}>

                    <label>Task Title</label>

                    <input
                        className="form-control mb-2"
                        value={title}
                        onChange={e => {
                            setTitle(e.target.value);
                            setError("");
                        }}
                        required
                    />

                    {title.trim().length > 0 && title.trim().length < 3 && (
                        <p className="text-danger">
                            Title must contain at least 3 characters
                        </p>
                    )}

                    <label>Priority</label>

                    <select
                        className="form-select mb-3"
                        value={priority}
                        onChange={e => setPriority(e.target.value)}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>

                    <p className="text-danger">{error}</p>

                    <button className="btn btn-primary">
                        Add Task
                    </button>

                </form>
            </Card>

        </div>
    );
}

export default AddTaskPage;
