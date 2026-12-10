import { useEffect, useState } from "react";

export function useScrollBar(tabsRef, scrollBarRef) {
  const [overflow, setOverflow] = useState(0);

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
  }, [scrollBarRef, tabsRef]);

  useEffect(() => {
    scrollBarRef.current.scrollLeft = tabsRef.current.scrollLeft;
  }, [overflow, scrollBarRef, tabsRef]);

  return overflow;
}
