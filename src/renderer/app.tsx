import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import ConfirmationModal from "./confirmation.modal";
import router from "./router";
import UserProvider from "./user.provider";

ReactDOM.createRoot(document.body).render(
  <React.StrictMode>
    <UserProvider>
      <ConfirmationModal>
        <RouterProvider router={router} />
      </ConfirmationModal>
    </UserProvider>
  </React.StrictMode>,
);
