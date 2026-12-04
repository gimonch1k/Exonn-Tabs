import Tab from "../Tab/Tab";

import styles from "./Tabs.module.css";

export default function Tabs() {
  return (
    <ul className={styles.tabs}>
      <Tab />
      <Tab />
      <Tab />
    </ul>
  );
}
