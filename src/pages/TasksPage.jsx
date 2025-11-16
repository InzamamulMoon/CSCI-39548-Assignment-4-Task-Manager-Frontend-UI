import React, { useReducer, useEffect } from "react";
import { TaskList, TaskForm, TaskContext } from "../components";
import { tasksReducer } from "../tasksReducer";
import { Container, Typography } from "@mui/material";
import axios from "axios";

const TasksPage = () => {
  const [taskList, dispatch] = useReducer(tasksReducer, []);

  useEffect(() => {
    async function getTasks() {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/todos?_limit=5");
        dispatch({
          type: "SET_TASKS",
          payload: response.data.map(task => ({
            id: task.id,
            description: task.title,
            completed: task.completed
          }))
        });
      } catch (err) {
        console.error(err);
      }
    }
    getTasks();
  }, []);

  const addTask = desc => dispatch({ type: "ADD_TASK", payload: { id: Date.now(), description: desc, completed: false }});
  const deleteTask = index => dispatch({ type: "DELETE_TASK", payload: index });
  const updateCompleted = (index, completed) => dispatch({ type: "UPDATE_TASK", payload: { index, updates: { completed } }});
  const updateDescription = (index, description) => dispatch({ type: "UPDATE_TASK", payload: { index, updates: { description } }});

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h3" gutterBottom>My Tasks</Typography>
      <TaskContext.Provider value={{ addTask, deleteTask, updateCompleted, updateDescription }}>
        <TaskForm />
        <TaskList tasks={taskList} />
      </TaskContext.Provider>
    </Container>
  );
};

export default TasksPage;
