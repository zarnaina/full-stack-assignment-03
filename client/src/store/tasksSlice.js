
import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
    name: "tasks",

    initialState: [],

    reducers: {
        setTasks: (state, action) => {
            return action.payload;
        },

        addTask: (state, action) => {
            state.push(action.payload);
        },

        toggleDone: (state, action) => {
            const task = state.find(
                item => item.id === action.payload
            );

            if (task) {
                task.done = !task.done;
            }
        },

        removeTask: (state, action) => {
            return state.filter(
                item => item.id !== action.payload
            );
        }
    }
});

export const {
    setTasks,
    addTask,
    toggleDone,
    removeTask
} = tasksSlice.actions;

export default tasksSlice.reducer;
