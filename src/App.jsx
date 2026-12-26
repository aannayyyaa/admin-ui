import "./App.css";
import SignInPage from "./pages/signIn";
import SignUpPage from "./pages/signUp";
import ErrorPage from "./pages/error";
import PageRegister from "./pages/dashboard.jsx";
import DashboardPage from "./pages/dashboard.jsx";
import { createBrowserRouter, RouterProvider, Link } from "react-router-dom";

function App() {
  
  const myRouter = createBrowserRouter([
    {
      path: "/dashboard",
      element: <DashboardPage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/login",
      element: <SignInPage />,
    },
    {
      path: "/register",
      element: <SignUpPage />,
    },
  ]);

  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
}

export default App;