import { Link } from "react-router";

import styles from "./PinnedTabsLink.module.css";

export default function PinnedTabsLink({ tab }) {
  const Icon = tab.icon;

  return (
    <Link to={tab.url} className={styles.link}>
      <Icon className={styles.icon} />
      <div className={styles.text}>{tab.title}</div>
    </Link>
  );
}
