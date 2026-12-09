import { useEffect, useState } from "react";

export function useTabsOverflow(tabsRef, tabs) {
  const [visibleTabs, setVisibleTabs] = useState([]);
  const [dropdownTabs, setDropdownTabs] = useState([]);

  useEffect(() => {
    const tabsContainer = tabsRef.current;

    const observer = new ResizeObserver(() => {
      const availableWidth = tabsContainer.clientWidth;

      const tabsInfo = Array.from(tabsContainer.querySelectorAll("[data-tab-id]")).map((element) => {
        const tab = tabs.find((tab) => String(tab.id) === element.dataset.tabId);

        return {
          ...tab,
          width: element.getBoundingClientRect().width,
        };
      });

      let usedWidth = 0;

      const newVisibleTabs = [];
      const newDropdownTabs = [];

      let isOverflow = false;

      tabsInfo.forEach((tab) => {
        if (!isOverflow && usedWidth + tab.width <= availableWidth) {
          newVisibleTabs.push(tab);
          usedWidth += tab.width;
        } else {
          isOverflow = true;
          newDropdownTabs.push(tab);
        }
      });

      setVisibleTabs(newVisibleTabs);
      setDropdownTabs(newDropdownTabs);
    });

    observer.observe(tabsContainer);

    return () => observer.disconnect();
  }, [tabsRef, tabs]);

  return { visibleTabs, dropdownTabs };
}
