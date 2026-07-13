import { AiFillDelete } from "react-icons/ai";
import { MdCalendarToday } from "react-icons/md";
import styles from "./TodoItem.module.css";
function TodoItem({ todoId, todoName, todoDate, onDeleteClick }) {
  const formattedDate = new Date(`${todoDate}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );
  return (
    <article className={styles.todoItem}>
      <div className={styles.container}>
        <div className={styles.taskDetails}>
          <div className={styles.taskIcon}>
            {todoName.charAt(0).toUpperCase()}
          </div>
          <div className={styles.taskContent}>
            <h2 className={styles.taskName}>{todoName}</h2>

            <p className={styles.taskDate}>
              <MdCalendarToday />
              {formattedDate}
            </p>
          </div>
        </div>
        <button
          type="button"
          className={styles.deleteButton}
          onClick={() => onDeleteClick(todoId)}
          aria-label={`Delete ${todoName}`}
          title="Delete task"
        >
          <AiFillDelete />
        </button>
      </div>
    </article>
  );
}
export default TodoItem;
