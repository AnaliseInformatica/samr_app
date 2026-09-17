import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import ConfirmationModal from "./confirmation.modal";
import router from "./router";

ReactDOM.createRoot(document.body).render(
  <React.StrictMode>
    <ConfirmationModal>
      <RouterProvider router={router} />
    </ConfirmationModal>
  </React.StrictMode>,
);
