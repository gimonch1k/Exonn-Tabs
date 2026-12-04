import DropDown from "../DropDown/DropDown";
import PinnedTabs from "../PinnedTabs/PinnedTabs";
import Tabs from "../Tabs/Tabs";

import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <PinnedTabs />

      <Tabs />

      <DropDown />
    </header>
  );
}
