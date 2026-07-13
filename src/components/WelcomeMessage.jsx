import { LuClipboardList } from "react-icons/lu";
import styles from "./WelcomeMessage.module.css";

function WelcomeMessage() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.iconWrapper}>
        <LuClipboardList />
      </div>

      <h2 className={styles.title}>No tasks added yet</h2>

      <p className={styles.message}>
        Add your first task using the form above and start organizing your day.
      </p>
    </div>
  );
}

export default WelcomeMessage;
