import { Link } from "react-router";

import styles from "./DropDownLink.module.css";

export default function DropDownLink({ tab }) {
  const Icon = tab.icon;
  return (
    <Link className={styles.link} to={tab.url}>
      <Icon className={styles.icon} />
      <div className={styles.text}>{tab.title}</div>
    </Link>
  );
}
