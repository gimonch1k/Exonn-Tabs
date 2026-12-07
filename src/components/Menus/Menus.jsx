import { cloneElement, createContext, useContext, useState } from "react";

import styles from "./Menus.module.css";
import { createPortal } from "react-dom";
import { useOutsideClick } from "../../hooks/useOutsideClick";

const MenusContext = createContext();

export default function Menus({ children }) {
  const [isOpenName, setIsOpenName] = useState("");
  const [position, setPosition] = useState({ x: 0, y: 0 });
  console.log(position);

  const close = () => setIsOpenName("");
  const open = (newOpenName) => setIsOpenName(newOpenName);

  return (
    <MenusContext.Provider value={{ isOpenName, close, open, position, setPosition }}>{children}</MenusContext.Provider>
  );
}

function Trigger({ children, name }) {
  const { isOpenName, open, close, position, setPosition } = useContext(MenusContext);

  const handleOpenMenu = (e) => {
    e.preventDefault();

    const currentX = e.clientX;
    const currentY = e.clientY;
    const positionIsChanged = position.x !== currentX || position.y !== currentY;

    isOpenName === "" || isOpenName !== name || positionIsChanged ? open(name) : close();

    setPosition({
      x: currentX,
      y: currentY,
    });
  };

  return cloneElement(children, { onContextMenu: handleOpenMenu });
}

function Content({ children, name }) {
  const { isOpenName, close, position } = useContext(MenusContext);
  const ref = useOutsideClick(close);

  if (name !== isOpenName) return;

  return createPortal(
    <ul
      ref={ref}
      className={styles.content}
      style={{ top: `${position.y}px`, left: `${position.x}px` }}
      onClick={close}
    >
      {children}
    </ul>,
    document.body,
  );
}

function Item({ children }) {
  return <li className={styles.item}>{children}</li>;
}

Menus.Trigger = Trigger;
Menus.Content = Content;
Menus.Item = Item;
