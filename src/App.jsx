import "./App.css";
import SignInPage from "./pages/signIn";
import SignUpPage from "./pages/signUp";
import ErrorPage from "./pages/error";
import PageLogin from "./Latihan/pages/PageLogin.jsx";
import { createBrowserRouter, RouterProvider, Link } from "react-router-dom";

function App() {
  
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <PageLogin />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/login",
      element: <SignInPage />,
    },
    {
      path: "/register",
      element: <SignUpPage />,
    }
  ]);

  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
}

export default App;