import { createContext, useContext, useReducer } from "react";
import { tabs } from "../data/tabs";

const TabsContext = createContext();

const initialState = {
  tabs,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "tabs/pin": {
      const tabsPin = state.tabs.map((tab) => (tab.id === action.payload ? { ...tab, pinned: true } : tab)).slice();
      const sortedTabsByPin = tabsPin.sort((a, b) => Number(b.pinned) - Number(a.pinned));
      return {
        ...state,
        tabs: sortedTabsByPin,
      };
    }

    default:
      return state;
  }
};

function TabsProvider({ children }) {
  const [{ tabs }, dispatch] = useReducer(reducer, initialState);

  return <TabsContext.Provider value={{ tabs, dispatch }}>{children}</TabsContext.Provider>;
}

function useTabs() {
  const context = useContext(TabsContext);
  if (context === undefined) throw new Error("TabsContext was used outside TabsProvider");
  return context;
}

export { TabsProvider, useTabs };
