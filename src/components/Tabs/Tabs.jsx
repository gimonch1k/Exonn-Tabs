import Tab from "../Tab/Tab";

import { tabs } from "../../data/tabs";

import styles from "./Tabs.module.css";

export default function Tabs() {
  return (
    <ul className={styles.tabs}>
      {tabs.map((tab) => (
        <Tab key={tab.id} tab={tab} />
      ))}
    </ul>
  );
}
