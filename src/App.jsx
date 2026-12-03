import { createBrowserRouter, redirect, RouterProvider } from "react-router";

import AppLayout from "./components/AppLayout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Banking from "./pages/Banking";
import Telefonie from "./pages/Telefonie";
import Accounting from "./pages/Accounting";
import Verkauf from "./pages/Verkauf";
import Statistik from "./pages/Statistik";
import PostOffice from "./pages/PostOffice";
import Administration from "./pages/Administration";
import Help from "./pages/Help";
import Warenbestand from "./pages/Warenbestand";
import Auswahllisten from "./pages/Auswahllisten";
import Einkauf from "./pages/Einkauf";
import Rechn from "./pages/Rechn";
import Lagerverwaltung from "./pages/Lagerverwaltung";

const router = createBrowserRouter([
  {
    path: "/",
    loader: () => redirect("/dashboard"),
  },
  {
    path: "/",
    Component: AppLayout,
    children: [
      {
        path: "dashboard",
        Component: Dashboard,
      },
      {
        path: "banking",
        Component: Banking,
      },
      {
        path: "telefonie",
        Component: Telefonie,
      },
      {
        path: "accounting",
        Component: Accounting,
      },
      {
        path: "verkauf",
        Component: Verkauf,
      },
      {
        path: "statistik",
        Component: Statistik,
      },
      {
        path: "postoffice",
        Component: PostOffice,
      },
      {
        path: "administration",
        Component: Administration,
      },
      {
        path: "help",
        Component: Help,
      },
      {
        path: "warenbestand",
        Component: Warenbestand,
      },
      {
        path: "auswahllisten",
        Component: Auswahllisten,
      },
      {
        path: "einkauf",
        Component: Einkauf,
      },
      {
        path: "rechn",
        Component: Rechn,
      },
      {
        path: "lagerverwaltung",
        Component: Lagerverwaltung,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
