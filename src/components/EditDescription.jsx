import { useState } from "react";

export default function EditDescription({
  index,
  description,
  onEdit,
  onCancel,
}) {
  const [descriptionField, setDescriptionField] = useState(description);

  function handleSubmit(e) {
    e.preventDefault();
    onEdit(index, descriptionField);
    onCancel();
  }

  function handleCancel(e) {
    if (e.key === "Escape") {
      onCancel();
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        id={`edit-description-${index}`}
        value={descriptionField}
        placeholder="Enter description"
        onChange={(e) => setDescriptionField(e.target.value)}
        onKeyDown={handleCancel}
      />
      <button type="submit">Save</button>
    </form>
  );
}
