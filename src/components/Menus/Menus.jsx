import { cloneElement, createContext, useContext, useLayoutEffect, useState } from "react";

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

  const isToggleTrigger = name === "pinnedTabs" || name === "dropdown";

  const handleOpenMenu = (e) => {
    e.preventDefault();

    let currentX;
    let currentY;

    if (name === "pinnedTabs") {
      const rect = e.currentTarget.getBoundingClientRect();

      currentX = rect.left;
      currentY = rect.bottom;
    } else if (name === "dropdown") {
      const rect = e.currentTarget.getBoundingClientRect();

      currentX = rect.right;
      currentY = rect.bottom;
    } else {
      currentX = e.clientX;
      currentY = e.clientY;
    }

    const isSameMenuOpen = isOpenName === name;
    const positionIsChanged = position.x !== currentX || position.y !== currentY;

    if (isSameMenuOpen && (isToggleTrigger || !positionIsChanged)) {
      close();
      return;
    }

    setPosition({ x: currentX, y: currentY });
    open(name);
  };

  return cloneElement(children, {
    "data-menu-trigger": "",
    [isToggleTrigger ? "onClick" : "onContextMenu"]: handleOpenMenu,
  });
}

function Content({ children, name }) {
  const { isOpenName, close, position } = useContext(MenusContext);

  const ref = useOutsideClick((e) => {
    if (e.target.closest("[data-menu-trigger]")) return;
    close();
  });

  const [contentWidth, setContentWidth] = useState(0);

  useLayoutEffect(() => {
    if (ref.current) {
      setContentWidth(ref.current.offsetWidth);
    }
  }, [isOpenName, ref]);

  if (name !== isOpenName) return;

  return createPortal(
    <ul
      ref={ref}
      className={`${styles.content} ${name === "dropdown" && styles.dropdown}`}
      style={{
        top: `${name === "pinnedTabs" ? position.y + 10 : position.y}px`,
        left: `${name === "dropdown" ? position.x - contentWidth : position.x}px`,
      }}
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
