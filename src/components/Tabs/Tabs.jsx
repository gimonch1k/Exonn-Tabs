import { Fragment } from "react";

import SortableTab from "../TabSortable/TabSortable";
import Menus from "../Menus/Menus";
import ButtonPin from "../ButtonPin/ButtonPin";

import { useTabs } from "../../contexts/TabsContext";

import styles from "./Tabs.module.css";

export default function Tabs({ tabsRef }) {
  const { tabs, dispatch } = useTabs();

  const sortedTabs = [...tabs].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  return (
    <ul ref={tabsRef} className={styles.tabs}>
      {sortedTabs.map((tab, i) => (
        <Fragment key={tab.id}>
          <Menus.Trigger name={tab.id.toString()}>
            <SortableTab tab={tab} index={i} />
          </Menus.Trigger>

          <Menus.Content name={tab.id.toString()}>
            <Menus.Item>
              <ButtonPin
                onClick={() => dispatch({ type: tab.pinned ? "tabs/unpin" : "tabs/pin", payload: tab.id })}
                pinned={tab.pinned}
              />
            </Menus.Item>
          </Menus.Content>
        </Fragment>
      ))}
    </ul>
  );
}
