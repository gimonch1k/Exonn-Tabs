import { useEffect, useRef, useState } from "react";

import DropDown from "../DropDown/DropDown";
import PinnedTabs from "../PinnedTabs/PinnedTabs";
import Tabs from "../Tabs/Tabs";
import Menus from "../Menus/Menus";

import { useTabsOverflow } from "../../hooks/useTabsOverflow";
import { useTabs } from "../../contexts/TabsContext";

import styles from "./Header.module.css";

export default function Header() {
  const tabsRef = useRef(null);
  const scrollBarRef = useRef(null);
  const [overflow, setOverflow] = useState(0);

  const { tabs } = useTabs();
  const { dropdownTabs, visibleTabs } = useTabsOverflow(tabsRef, tabs);

  useEffect(() => {
    const tabs = tabsRef.current;
    const scrollBar = scrollBarRef.current;

    function syncTabs() {
      scrollBar.scrollLeft = tabs.scrollLeft;
    }

    function syncScrollBar() {
      tabs.scrollLeft = scrollBar.scrollLeft;
    }

    function measure() {
      setOverflow(tabs.scrollWidth - tabs.clientWidth);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(tabs);
    Array.from(tabs.children).forEach((child) => observer.observe(child));

    tabs.addEventListener("scroll", syncTabs);
    scrollBar.addEventListener("scroll", syncScrollBar);

    return () => {
      observer.disconnect();
      tabs.removeEventListener("scroll", syncTabs);
      scrollBar.removeEventListener("scroll", syncScrollBar);
    };
  }, []);

  useEffect(() => {
    scrollBarRef.current.scrollLeft = tabsRef.current.scrollLeft;
  }, [overflow]);

  return (
    <>
      <header className={styles.header}>
        <Menus>
          <PinnedTabs />

          <Tabs tabsRef={tabsRef} visibleTabs={visibleTabs} />

          <DropDown dropdownTabs={dropdownTabs} />
        </Menus>
      </header>

      <div
        ref={scrollBarRef}
        className={styles.scrollBar}
        style={{ backgroundColor: overflow <= 0 ? "var(--color-white-200)" : "var(--color-white)" }}
      >
        <div className={styles.scrollBarContent} style={{ width: `calc(100% + ${overflow}px)` }} />
      </div>
    </>
  );
}
