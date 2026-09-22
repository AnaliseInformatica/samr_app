import { jwtDecode } from "jwt-decode";
import { createHashRouter, redirect } from "react-router-dom";
import { DashboardPage } from "./pages/dashboard.page";
import { HomePage } from "./pages/home.page";
import { LoginPage } from "./pages/login.page";
import { ProductsPage } from "./pages/products/products.page";
import { QuotesPage } from "./pages/quotes.tsx/quotes.page";
import { SuppliersPage } from "./pages/suppliers/suppliers.page";
import { UsersPage } from "./pages/users/users.page";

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
    element: <HomePage />,
    loader: requireAuth,
    children: [
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/users", element: <UsersPage /> },
      { path: "/suppliers", element: <SuppliersPage /> },
      { path: "/products", element: <ProductsPage /> },
      { path: "/quotes", element: <QuotesPage /> },
    ],
  },
]);

export default router;
