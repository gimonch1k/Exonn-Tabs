import { cloneElement, createContext, useContext, useState } from "react";

import styles from "./Menus.module.css";
import { createPortal } from "react-dom";

const MenusContext = createContext();

export default function Menus({ children }) {
  const [isOpenName, setIsOpenName] = useState("");

  const close = () => setIsOpenName("");
  const open = (newOpenName) => setIsOpenName(newOpenName);

  return <MenusContext.Provider value={{ isOpenName, close, open }}>{children}</MenusContext.Provider>;
}

function Trigger({ children, name }) {
  const { isOpenName, open, close } = useContext(MenusContext);

  const handleOpenMenu = (e) => {
    e.preventDefault();
    isOpenName === "" || isOpenName !== name ? open(name) : close();
  };

  console.log(name);

  return cloneElement(children, { onContextMenu: handleOpenMenu });
}

function Content({ children, name }) {
  const { isOpenName, close } = useContext(MenusContext);

  if (name !== isOpenName) return;

  return createPortal(<ul className={styles.content}>{children}</ul>, document.body);
}

function Item({ children }) {
  return <li className={styles.item}>{children}</li>;
}

Menus.Trigger = Trigger;
Menus.Content = Content;
Menus.Item = Item;
