import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Mainlayout from "./Layout/MainLayout.jsx";
import Register from "./Page/Register.jsx";
import Login from "./Page/Login.jsx";
import InvoiceForm from "./Component/Forms/InvoiceForm.jsx";
import Dashboard from "./Page/Dashboard.jsx";
import ViewInvoice from "./Page/ViewInvoice.jsx";
import AuthLayout from "./Layout/AuthLayout.jsx";
import { Toaster } from "react-hot-toast";
import Home from "./Page/Home.jsx";
import HomeLayout from "./Layout/HomeLayout.jsx";
import Invoice from "./Page/Invoice.jsx";
import Setting from "./Page/Setting.jsx";
import Profile from "./Page/Profile.jsx";
import User from "./Page/User.jsx";
import ClientForm from "./Component/Forms/ClientForm.jsx";
import ClientEdit from "./Component/Forms/ClientEdit.jsx";
import ForgotPassword from "./Page/ForgotPassword.jsx";
import VerifyOTP from "./Page/VerifyOTP.jsx";
import ResetPassword from "./Page/ResetPassword.jsx";
import Products from "./Page/Product.jsx"; 

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      { index: true, element: <Home /> },
    ],
  },
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { path: "register", element: <Register /> },
      { path: "login", element: <Login /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "verify-otp", element: <VerifyOTP /> },
      { path: "reset-password", element: <ResetPassword /> },
    ],
  },
  {
    path: "/dashboard",
    element: <Mainlayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "invoice", element: <Invoice /> },
      { path: "invoice/create", element: <InvoiceForm /> },
      { path: "invoice/:id", element: <ViewInvoice /> },
      { path: "products", element: <Products /> }, 
      { path: "setting", element: <Setting /> },
      { path: "profile", element: <Profile /> },
      { path: "users", element: <User /> },
      { path: "users/create", element: <ClientForm /> },
      { path: "users/edit/:id", element: <ClientEdit /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster position="top-right" />
    <RouterProvider router={router} />
  </StrictMode>,
);