import React from "react";
import Task from "./Task";
import { Box, Typography } from "@mui/material";

function TaskList({ tasks = [], onDelete, onComplete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <Typography variant="body1" sx={{ mt: 2 }}>
        No tasks to display.
      </Typography>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1" gutterBottom>
        Total tasks: {tasks.length}
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {tasks.map((task, index) => (
          <Task
            key={task.id}
            index={index}
            description={task.description}
            completed={task.completed}
            onDelete={() => onDelete(index)}
            onComplete={(checked) => onComplete(index, checked)}
            onEdit={(newDesc) => onEdit(index, newDesc)}
          />
        ))}
      </Box>
    </Box>
  );
}

export default TaskList;
