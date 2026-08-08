import { createBrowserRouter } from "react-router";
import { ROUTES } from "@/shared/routes";
import App from "../App";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    Component: App,
  },
]);
