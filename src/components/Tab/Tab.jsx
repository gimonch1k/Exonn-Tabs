import { NavLink } from "react-router";
import styles from "./Tab.module.css";

export default function Tab({ tab }) {
  const Icon = tab.icon;

  return (
    <li className={styles.tab}>
      <NavLink to={tab.url} className={styles.link}>
        <Icon className={styles.icon} />
        <div>{tab.title}</div>
      </NavLink>
    </li>
  );
}
