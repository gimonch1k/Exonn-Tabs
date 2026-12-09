import Menus from "../Menus/Menus";
import DropDownLink from "../DropDownLink/DropDownLink";
import Empty from "../Empty/Empty";

import styles from "./DropDown.module.css";

export default function DropDown({ dropdownTabs }) {
  return (
    <>
      <Menus.Trigger name="dropdown">
        <button className={`btn ${styles.dropDown}`}>
          <svg width="9" height="6" viewBox="0 0 9 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.5 5.55L0 1.05L1.05 0L4.5 3.45L7.95 0L9 1.05L4.5 5.55Z" fill="#343434" />
          </svg>
        </button>
      </Menus.Trigger>

      <Menus.Content name="dropdown">
        {dropdownTabs.length > 0 ? (
          dropdownTabs.map((tab) => (
            <Menus.Item key={tab.id}>
              <DropDownLink tab={tab} />
            </Menus.Item>
          ))
        ) : (
          <Empty>DropDown is empty</Empty>
        )}
      </Menus.Content>
    </>
  );
}
