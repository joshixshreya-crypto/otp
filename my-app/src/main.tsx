import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { SnackbarProvider } from "./utils/HandleAlert.tsx";
import OtpScreen from "./api/OtpScreen.tsx";
import { BrowserRouter } from "react-router-dom";
import Login from "./App.tsx";
import Home from "./Home.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <SnackbarProvider>
        <Home/>
      </SnackbarProvider>
    </BrowserRouter>
  </StrictMode>
);
