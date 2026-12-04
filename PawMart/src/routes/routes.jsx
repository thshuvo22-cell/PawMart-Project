
import { createHashRouter, Navigate } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import MyProfile from "../pages/MyProfile";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import PrivateRoute from "./PrivateRoute";
import ForgetPass from "../pages/ForgetPass";
import Error from "../pages/Error";
import MyOrders from "../pages/MyOrders";
import Adopt from "../pages/Adopt";
import FoodAccessories from "../pages/FoodAccessories";
import MyListing from "../pages/MyListing";
import UpdateListing from "../pages/UpdateListing";
import SuppliesDetails from "../pages/SuppliesDetails";
import AddListing from "../pages/AddListing";
import DeshboardLayout from "../layout/DeshboardLayout";
import DeshboardHome from "../pages/DeshboardHome";
import ManageServices from "../pages/ManageServices";
import ManageUsers from "../pages/ManageUsers";
import AllOrder from "../pages/AllOrder";
import Contact from "../pages/Contact";
import Blog from "../pages/Blog";
import Support from "../pages/Support";
import Privacy from "../pages/Privacy";
import About from "../pages/About";
import CartPage from "../pages/CartPage";

export const router = createHashRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/adopt",
        element: <Adopt />,
      },
      {
        path: "/food-accessories",
        element: <FoodAccessories />,
      },
      // Keep the previous URL working, but send visitors to the new pet-only section.
      {
        path: "/petsSupplies",
        element: <Navigate to="/adopt" replace />,
      },
      {
        path: "/myProfile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/details/:id",
        element: <SuppliesDetails />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/forget/:email",
        element: <ForgetPass />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/support",
        element: <Support />,
      },
      {
        path: "/privacy",
        element: <Privacy />,
      },
    ],
  },
  {
    path: "/",
    element: (
      <PrivateRoute>
        <DeshboardLayout />
      </PrivateRoute>
    ),
    errorElement: <Error />,
    children: [
      {
        path: "/dashboard",
        element: <DeshboardHome />,
      },
      {
        path: "/dashboard/myProfile",
        element: <MyProfile />,
      },
      {
        path: "/dashboard/mylisting",
        element: <MyListing />,
      },
      {
        path: "/dashboard/add-listing",
        element: <AddListing />,
      },
      {
        path: "/dashboard/update-listing/:id",
        element: <UpdateListing />,
      },
      {
        path: "/dashboard/myorders",
        element: <MyOrders />,
      },
      {
        path: "/dashboard/manage-services",
        element: <ManageServices />,
      },
      {
        path: "/dashboard/manage-users",
        element: <ManageUsers />,
      },
      {
        path: "/dashboard/all-orders",
        element: <AllOrder />,
      },
    ],
  },
]);

export default router;
