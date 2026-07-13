import styles from "./AppName.module.css";

function AppName() {
  return (
    <header className={styles.header}>
      <p className={styles.label}>DAILY PLANNER</p>
      <h1 className={styles.todoHeading}>Focus Todo</h1>
      <p className={styles.subtitle}>
        Organize your tasks and make every day productive.
      </p>
    </header>
  );
}

export default AppName;
