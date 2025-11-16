import React, { useState } from "react";

function TaskForm({ onAdd }) {
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!description.trim()) return;

    onAdd(description);
    setDescription("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        New Task:{" "}
        <input
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        ></input>
      </label>
      <button type="submit"> Add Task</button>
    </form>
  );
}

export default TaskForm;
