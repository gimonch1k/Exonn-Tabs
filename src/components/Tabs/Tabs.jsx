import { Fragment } from "react";

import Tab from "../Tab/Tab";
import Menus from "../Menus/Menus";

import { tabs } from "../../data/tabs";

import styles from "./Tabs.module.css";

export default function Tabs({ tabsRef }) {
  return (
    <ul ref={tabsRef} className={styles.tabs}>
      {tabs.map((tab) => (
        <Fragment key={tab.id}>
          <Menus.Trigger name={tab.id.toString()}>
            <Tab tab={tab} />
          </Menus.Trigger>

          <Menus.Content name={tab.id.toString()}>
            <Menus.Item>{tab.title}</Menus.Item>
            <Menus.Item>MAAAN</Menus.Item>
          </Menus.Content>
        </Fragment>
      ))}
    </ul>
  );
}
