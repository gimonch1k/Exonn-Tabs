import Tabs from "../Tabs/Tabs";

import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div>Pinned Tabs</div>

      <Tabs />

      <div>DropDown</div>
    </header>
  );
}
