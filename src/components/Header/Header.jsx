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
  const { dropdownTabs } = useTabsOverflow(tabsRef, tabs);

  useEffect(() => {
    const tabs = tabsRef.current;
    const scrollBar = scrollBarRef.current;

    // кто сейчас «ведущий»: эхо от второго элемента игнорируем
    let source = null;
    let timer;

    const link = (from, to, name) => () => {
      if (source && source !== name) return;
      source = name;
      to.scrollLeft = from.scrollLeft;
      clearTimeout(timer);
      timer = setTimeout(() => (source = null), 100);
    };

    const syncTabs = link(tabs, scrollBar, "tabs");
    const syncScrollBar = link(scrollBar, tabs, "bar");

    const measure = () => setOverflow(tabs.scrollWidth - tabs.clientWidth);

    const observer = new ResizeObserver(measure);
    observer.observe(tabs);
    Array.from(tabs.children).forEach((child) => observer.observe(child));

    tabs.addEventListener("scroll", syncTabs, { passive: true });
    scrollBar.addEventListener("scroll", syncScrollBar, { passive: true });

    return () => {
      clearTimeout(timer);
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

          <Tabs tabsRef={tabsRef} />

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
