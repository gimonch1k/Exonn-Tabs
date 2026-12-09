import { Fragment } from "react";

import Tab from "../Tab/Tab";
import Menus from "../Menus/Menus";
import ButtonPin from "../ButtonPin/ButtonPin";

import { useTabs } from "../../contexts/TabsContext";

import styles from "./Tabs.module.css";

export default function Tabs({ tabsRef, visibleTabs }) {
  const { tabs, dispatch } = useTabs();

  const sortedTabs = [...tabs].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  return (
    <ul ref={tabsRef} className={styles.tabs}>
      {sortedTabs.map((tab) => (
        <Fragment key={tab.id}>
          <Menus.Trigger name={tab.id.toString()}>
            <Tab tab={tab} />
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
