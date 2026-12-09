import { useEffect, useState } from "react";

export default function useTabsOverflow(tabsRef) {
  const [visibleTabs, setVisibleTabs] = useState([]);
  const [dropdownTabs, setDropdownTabs] = useState([]);

  useEffect(() => {
    const tabsContainer = tabsRef.current;

    const observer = new ResizeObserver(() => {
      const tabs = tabsContainer.querySelectorAll("[data-tab-id]");
      const availableWidth = tabsContainer.clientWidth;

      const tabsInfo = Array.from(tabs).map((tab) => ({
        id: tab.dataset.tabId,
        width: tab.getBoundingClientRect().width,
      }));

      let usedWidth = 0;

      const newVisibleTabs = [];
      const newDropdownTabs = [];

      tabsInfo.forEach((tab) => {
        if (usedWidth + tab.width <= availableWidth) {
          newVisibleTabs.push(tab);
          usedWidth += tab.width;
        } else {
          newDropdownTabs.push(tab);
        }
      });

      setVisibleTabs(newVisibleTabs);
      setDropdownTabs(newDropdownTabs);
    });

    observer.observe(tabsContainer);

    return () => observer.disconnect();
  }, [tabsRef]);

  return { visibleTabs, dropdownTabs };
}
