import { jwtDecode } from "jwt-decode";
import {
  createHashRouter,
  Navigate,
  redirect,
  useLocation,
} from "react-router-dom";
import { DashboardPage } from "./pages/dashboard.page";
import { HomePage } from "./pages/home.page";
import { LoginPage } from "./pages/login.page";
import { ProductsLayout } from "./pages/products/products.layout";
import { ListProductsPage } from "./pages/products/products.page";
import { CreateQuotesPage } from "./pages/quotes/quotes.create.page";
import { QuotesLayout } from "./pages/quotes/quotes.layout";
import { ListQuotesPage } from "./pages/quotes/quotes.page";
import { SuppliersLayout } from "./pages/suppliers/suppliers.layout";
import { ListSuppliersPage } from "./pages/suppliers/suppliers.list.page";
import { CreateUsersPage } from "./pages/users/users.create.page";
import { EditUsersPage } from "./pages/users/users.edit.page";
import { UsersLayout } from "./pages/users/users.layout";
import { ListUsersPage } from "./pages/users/users.list.page";
import { Erro404Page } from "./pages/404.page";
import { ConfigLayout } from "./pages/configs/config.layout";
import { ConfigRolePage } from "./pages/configs/config.role.page";

async function requireAuth(): Promise<null> {
  const token = (await window.electron.get_token()) as string;
  if (!token) throw redirect("/sign-in");

  const decoded = jwtDecode(token);
  const currentTime = Date.now() / 1000;
  if (!decoded.exp || decoded.exp! < currentTime) throw redirect("/sign-in");

  return null;
}

const router = createHashRouter([
  {
    path: "*",
    element: <Erro404Page />,
  },
  {
    path: "/sign-in",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <HomePage />,
    loader: requireAuth,
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      {
        path: "users",
        element: <UsersLayout />,
        children: [
          { index: true, element: <Navigate to="list" replace /> },
          { path: "list", element: <ListUsersPage /> },
          { path: "create", element: <CreateUsersPage /> },
          {
            path: "edit",
            Component: () => {
              const { state } = useLocation();
              return state ? <EditUsersPage /> : <Navigate to="list" replace />;
            },
          },
        ],
      },
      {
        path: "suppliers",
        element: <SuppliersLayout />,
        children: [
          { index: true, element: <Navigate to="list" replace /> },
          { path: "list", element: <ListSuppliersPage /> },
        ],
      },
      {
        path: "products",
        element: <ProductsLayout />,
        children: [
          { index: true, element: <Navigate to="list" replace /> },
          { path: "list", element: <ListProductsPage /> },
        ],
      },
      {
        path: "quotes",
        element: <QuotesLayout />,
        children: [
          { index: true, element: <Navigate to="list" replace /> },
          { path: "list", element: <ListQuotesPage /> },
          { path: "create", element: <CreateQuotesPage /> },
        ],
      },
      {
        path: "config",
        element: <ConfigLayout />,
        children: [
          { index: true, element: <Navigate to="role" replace /> },
          { path: "role", element: <ConfigRolePage /> },
        ],
      },
    ],
  },
]);

export default router;
