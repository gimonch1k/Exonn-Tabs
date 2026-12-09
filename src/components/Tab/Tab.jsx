import { NavLink } from "react-router";
import styles from "./Tab.module.css";

// onContextMenu provides from Menus.Toggle
export default function Tab({ tab, onContextMenu }) {
  const Icon = tab.icon;

  return (
    <li className={styles.tab} data-tab-id={tab.id}>
      <NavLink to={tab.url} className={styles.link} onContextMenu={(e) => onContextMenu(e)}>
        <Icon className={styles.icon} />
        <div>{tab.title}</div>
      </NavLink>
    </li>
  );
}
