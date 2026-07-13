import { useState } from "react";
import { IoAdd } from "react-icons/io5";
import styles from "./AddTodo.module.css";

function AddTodo({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
    setError("");
  };

  const handleDateChange = (event) => {
    setDueDate(event.target.value);
    setError("");
  };

  const handleAddButtonClicked = (event) => {
    event.preventDefault();

    if (todoName.trim() === "") {
      setError("Please enter a task name.");
      return;
    }

    if (dueDate === "") {
      setError("Please select a due date.");
      return;
    }
    onNewItem(todoName.trim(), dueDate);
    setDueDate("");
    setTodoName("");
    setError("");
  };
  return (
    <form className={styles.todoForm} onSubmit={handleAddButtonClicked}>
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="todo-name">
          Task name
        </label>

        <input
          id="todo-name"
          className={styles.input}
          type="text"
          placeholder="For example, learn React"
          value={todoName}
          onChange={handleNameChange}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} name="due-date">
          Due date
        </label>

        <input
          id="due-date"
          className={styles.input}
          type="date"
          value={dueDate}
          onChange={handleDateChange}
        />
      </div>

      <button className={styles.addButton} type="submit">
        <IoAdd className={styles.buttonIcon} />
        Add task
      </button>

      {error && <p className={styles.errorMessage}>{error}</p>}
    </form>
  );
}
export default AddTodo;
