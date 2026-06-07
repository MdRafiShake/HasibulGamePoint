import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Router from "./routers/router.jsx"; // router file
import { RouterProvider } from "react-router";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={Router} />
  </React.StrictMode>
);
