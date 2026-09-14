import { jwtDecode } from "jwt-decode";
import { createHashRouter, redirect } from "react-router-dom";
import { DashboardPage } from "./pages/dashboard.page";
import { LoginPage } from "./pages/login.page";

async function requireAuth(): Promise<null> {
  const token = (await window.electron.get_token()) as string;
  const decoded = jwtDecode(token);
  const currentTime = Date.now() / 1000;

  if (!token || decoded.exp < currentTime) {
    throw redirect("/sign-in");
  }
  return null;
}

const router = createHashRouter([
  {
    path: "/sign-in",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <DashboardPage />,
    loader: requireAuth,
    children: [],
  },
]);

export default router;
