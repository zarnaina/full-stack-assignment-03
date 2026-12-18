
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Card from "./Card";
import TaskItem from "./TaskItem";

import useAsync from "../hooks/useAsync";

import { setTasks, toggleDone, removeTask } from "../store/tasksSlice";

import {
    taskService,
    loadSeed
} from "../services/taskService";

import { useAuth } from "../context/AuthContext";

function TaskList() {
    const dispatch = useDispatch();

    const tasks = useSelector(state => state.tasks);

    const { user } = useAuth();

    const [search, setSearch] = useState("");

    const searchRef = useRef(null);

    const loadTasks = useCallback(async () => {
        await loadSeed(taskService, "/tasks.json");

        return taskService.getAll();
    }, []);

    const { data, loading, error } = useAsync(loadTasks);

    
useEffect(() => {
    if (!loading && searchRef.current) {
        searchRef.current.focus();
    }
}, [loading]);


    useEffect(() => {
        if (data) {
            dispatch(setTasks(data));
        }
    }, [data, dispatch]);

    const myTasks = useMemo(() => {
        return tasks.filter(task => {
            const belongsToUser = !task.userId || task.userId === user?.id;

            return belongsToUser &&
                task.title.toLowerCase().includes(search.toLowerCase());
        });
    }, [tasks, search, user]);

    const doneCount = useMemo(() => {
        return myTasks.filter(task => task.done).length;
    }, [myTasks]);

    if (loading) return <p>Loading tasks...</p>;

    if (error) return <p className="text-danger">{error}</p>;

    return (
        <div className="container mt-5">

            <h2>My Tasks</h2>

            <p>Completed Tasks: {doneCount}</p>

            <input
                ref={searchRef}
                className="form-control mb-3"
                placeholder="Search tasks..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <Card>
                {myTasks.length === 0 ? (
                    <p>No tasks found.</p>
                ) : (
                    myTasks.map(task => (
                        <TaskItem
                            key={task.id}
                            id={task.id}
                            title={task.title}
                            priority={task.priority}
                            done={task.done}
                            onToggle={id => dispatch(toggleDone(id))}
                            onDelete={id => {
                                try {
                                    taskService.remove(id);
                                    dispatch(removeTask(id));
                                } catch (err) {
                                    alert(err.message);
                                }
                            }}
                        />
                    ))
                )}
            </Card>

        </div>
    );
}

export default TaskList;
