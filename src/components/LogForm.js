import { useState } from "react";
import "../App.css";

const LogForm = ({ onSubmit }) => {
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    onSubmit(note);
    setNote("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Task accomplished:</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button className="btn btn-task" type="submit">
          Save the task!
        </button>
      </div>
    </form>
  );
};

export default LogForm;
