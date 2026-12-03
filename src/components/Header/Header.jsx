import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div>Pinned Tabs</div>
      <ul className={styles.tabs}>
        <li className={styles.tab}>Tab 1</li>
        <li className={styles.tab}>Tab 2</li>
        <li className={styles.tab}>Tab 3</li>
      </ul>
      <div>DropDown</div>
    </header>
  );
}
