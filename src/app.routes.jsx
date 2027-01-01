import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import LandingPage from "./features/auth/pages/LandingPage";
import RouteError from "./features/auth/pages/RouteError";
import ProtectedRoute from "./features/auth/components/ProtectedRoute";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";

export const router = createBrowserRouter([
  {
    path: "/home",
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    ),
    errorElement: <RouteError />,
  },
  {
    path: "/",
    element: <LandingPage />,
    errorElement: <RouteError />,
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <RouteError />,
  },
  {
    path: "/register",
    element: <Register />,
    errorElement: <RouteError />,
  },
  {
    path: "/interview/:interviewId",
    element: (
      <ProtectedRoute>
        <Interview />
      </ProtectedRoute>
    ),
    errorElement: <RouteError />,
  },
]);
