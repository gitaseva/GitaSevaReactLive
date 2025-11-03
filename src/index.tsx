import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App/App";
import "./i18n";

// Importing the Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";
import { UserProvider, useUser } from "../src/Contexts/UserContext"


const container = document.getElementById("root");
const root = createRoot(container!);

root.render(
  <React.Fragment>
    <UserProvider>
      <App />
    </UserProvider>
  </React.Fragment>
);

