import React, { useState, useContext } from "react";
import { TaskContext } from "./TaskContext";
import EditDescription from "./EditDescription";
import {
  Box,
  Checkbox,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

export function Task({ description, completed, index }) {
  const { deleteTask, updateCompleted, updateDescription } =
    useContext(TaskContext);
  const [editing, setEditing] = useState(false);

  return (
    <Card variant="outlined">
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Checkbox
            checked={completed}
            onChange={(e) => updateCompleted(index, e.target.checked)}
          />
          {editing ? (
            <EditDescription
              index={index}
              description={description}
              onEdit={updateDescription}
              onCancel={() => setEditing(false)}
            />
          ) : (
            <Typography
              sx={{
                textDecoration: completed ? "line-through" : "none",
                flexGrow: 1,
              }}
            >
              {description}
            </Typography>
          )}
          {!completed && (
            <Button
              variant="outlined"
              size="small"
              onClick={() => setEditing(true)}
            >
              Edit
            </Button>
          )}
          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={() => {
              deleteTask(index);
              setEditing(false);
            }}
          >
            Delete
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default Task;
