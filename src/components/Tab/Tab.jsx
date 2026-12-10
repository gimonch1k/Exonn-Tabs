import { NavLink } from "react-router";
import styles from "./Tab.module.css";

// onContextMenu provides from Menus.Toggle
export default function Tab({ tab, onContextMenu, sortableRef, isDragging, handleRef }) {
  const Icon = tab.icon;

  return (
    <li
      ref={(element) => {
        sortableRef(element);
        handleRef(element);
      }}
      className={styles.tab}
      data-tab-id={tab.id}
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <NavLink to={tab.url} className={styles.link} onContextMenu={(e) => onContextMenu(e)}>
        <Icon className={styles.icon} />
        <div>{tab.title}</div>
      </NavLink>
    </li>
  );
}
