import { createBrowserRouter, redirect, RouterProvider } from "react-router";

import AppLayout from "./components/AppLayout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Banking from "./pages/Banking";
import Telefonie from "./pages/Telefonie";

const router = createBrowserRouter([
  {
    path: "/",
    loader: () => redirect("dashboard"),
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
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
