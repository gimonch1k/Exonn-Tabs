import { useRef } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { isSortable } from "@dnd-kit/react/sortable";
import { PointerSensor, PointerActivationConstraints } from "@dnd-kit/dom";

import DropDown from "../DropDown/DropDown";
import PinnedTabs from "../PinnedTabs/PinnedTabs";
import Tabs from "../Tabs/Tabs";
import Menus from "../Menus/Menus";

import { useTabsOverflow } from "../../hooks/useTabsOverflow";
import { useTabs } from "../../contexts/TabsContext";

import styles from "./Header.module.css";
import { useScrollBar } from "../../hooks/useScrollBar";

export default function Header() {
  const tabsRef = useRef(null);
  const scrollBarRef = useRef(null);

  const { tabs, dispatch } = useTabs();

  const { dropdownTabs } = useTabsOverflow(tabsRef, tabs);
  const overflow = useScrollBar(tabsRef, scrollBarRef);

  return (
    <>
      <DragDropProvider
        sensors={(defaults) => [
          ...defaults.filter((sensor) => sensor !== PointerSensor),
          PointerSensor.configure({
            activationConstraints: [new PointerActivationConstraints.Distance({ value: 8 })],
          }),
        ]}
        onDragEnd={(event) => {
          if (event.canceled) return;

          const { source } = event.operation;

          if (isSortable(source)) {
            const { initialIndex, index } = source;

            if (initialIndex !== index) {
              dispatch({
                type: "tabs/reorder",
                payload: {
                  oldIndex: initialIndex,
                  newIndex: index,
                },
              });
            }
          }
        }}
      >
        <header className={styles.header}>
          <Menus>
            <PinnedTabs />

            <Tabs tabsRef={tabsRef} />

            <DropDown dropdownTabs={dropdownTabs} />
          </Menus>
        </header>
      </DragDropProvider>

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
