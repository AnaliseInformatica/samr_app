import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import ConfirmationModal from "./confirmation.modal";
import router from "./router";
import UserProvider from "./user.provider";
import Navbar from "./navbar";

ReactDOM.createRoot(document.body).render(
  <React.StrictMode>
    <UserProvider>
      <ConfirmationModal>
        <Navbar>
          <RouterProvider router={router} />
        </Navbar>
      </ConfirmationModal>
    </UserProvider>
  </React.StrictMode>,
);
