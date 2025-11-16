import React from "react";
import { Routes, Route } from "react-router-dom";
import { HomePage, TasksPage, TaskDetailPage } from "./pages";



const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/tasks" element={<TasksPage />} />
      <Route path="/tasks/:id" element={<TaskDetailPage />} />
    </Routes>
  );
};

export default App;
