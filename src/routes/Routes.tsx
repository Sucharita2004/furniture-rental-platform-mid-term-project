import { createBrowserRouter, Outlet } from "react-router-dom";

// Layouts
import UserWrapper from "../layouts/Userlayouts/UserWrapper";
import AdminWrapper from "../layouts/Adminlayouts/AdminWrapper";
import VendorWrapper from "../layouts/VendorLayouts/VendorWrapper";

// Common Components
import ScrollToTop from "../components/common/ScrollToTop";

// User Pages
import Home from "../pages/user/Home/Home";
import About from "../pages/user/About/About";
import Contact from "../pages/user/contact/Contact";
import FurnitureList from "../pages/user/Furniture/FurnitureList";
import FurnitureDetails from "../pages/user/Furniture/FurnitureDetails";
import Wishlist from "../pages/user/Wishlist";
import Cart from "../pages/user/Cart";
import Checkout from "../pages/user/Checkout";
import MyOrders from "../pages/user/MyOrders";
import OrderDetails from "../pages/user/OrderDetails";
import MyProfile from "../pages/user/MyProfile";
import Reviews from "../pages/user/Reviews";
import SaveAddresses from "../pages/user/SaveAddresses";
import NotFound from "../pages/NotFound";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminFurniture from "../pages/admin/AdminFurniture";
import AdminOrders from "../pages/admin/AdminOrders";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminReviews from "../pages/admin/AdminReviews";
import AdminCategories from "../pages/admin/AdminCategories";
import AdminPayments from "../pages/admin/AdminPayments";
import AdminSettings from "../pages/admin/AdminSettings";

// Vendor Pages
import VendorDashboard from "../pages/vendor/VendorDashboard";
import VendorBookings from "../pages/vendor/VendorBookings";
import VendorEarnings from "../pages/vendor/VendorEarnings";
import VendorProfile from "../pages/vendor/VendorProfile";
import VendorFurniture from "../pages/vendor/VendorFurniture";

// Auth Protection
import AuthenticationProtect from "../components/auth/AuthenticationProtect";
import AdminProtect from "../components/auth/AdminProtect";
import VendorProtect from "../components/auth/VendorProtect";
import AdminContact from "../pages/admin/AdminContact";

// Common Root Layout
const RootLayout = () => {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
};

const Routes = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      // User Routes
      {
        path: "/",
        element: <UserWrapper />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: "about",
            element: <About />,
          },
          {
            path: "contact",
            element: <Contact />,
          },
          {
            path: "furniture",
            element: <FurnitureList />,
          },
          {
            path: "furniture/:id",
            element: <FurnitureDetails />,
          },

          // Protected User Routes
          {
            element: <AuthenticationProtect />,
            children: [
              {
                path: "profile",
                element: <MyProfile />,
              },
              {
                path: "orders",
                element: <MyOrders />,
              },
              {
                path: "orders/:id",
                element: <OrderDetails />,
              },
              {
                path: "cart",
                element: <Cart />,
              },
              {
                path: "checkout",
                element: <Checkout />,
              },
              {
                path: "wishlist",
                element: <Wishlist />,
              },
              {
                path: "reviews",
                element: <Reviews />,
              },
              {
                path: "addresses",
                element: <SaveAddresses />,
              },
            ],
          },
        ],
      },

      // Admin Routes
      {
        path: "/admin",
        element: <AuthenticationProtect />,
        children: [
          {
            element: <AdminProtect />,
            children: [
              {
                element: <AdminWrapper />,
                children: [
                  {
                    index: true,
                    element: <AdminDashboard />,
                  },
                  {
                    path: "furniture",
                    element: <AdminFurniture />,
                  },
                  {
                    path: "categories",
                    element: <AdminCategories />,
                  },
                  {
                    path: "orders",
                    element: <AdminOrders />,
                  },
                  {
                    path: "users",
                    element: <AdminUsers />,
                  },
                  {
                    path: "payments",
                    element: <AdminPayments />,
                  },
                  {
                    path: "reviews",
                    element: <AdminReviews />,
                  },
                  {
                    path: "contact",
                    element: <AdminContact />,
                  },
                  {
                    path: "settings",
                    element: <AdminSettings />,
                  },
                ],
              },
            ],
          },
        ],
      },

      // Vendor Routes
      {
        path: "/vendor",
        element: <AuthenticationProtect />,
        children: [
          {
            element: <VendorProtect />,
            children: [
              {
                element: <VendorWrapper />,
                children: [
                  {
                    index: true,
                    element: <VendorDashboard />,
                  },
                  {
                    path: "furniture",
                    element: <VendorFurniture />,
                  },
                  {
                    path: "bookings",
                    element: <VendorBookings />,
                  },
                  {
                    path: "earnings",
                    element: <VendorEarnings />,
                  },
                  {
                    path: "profile",
                    element: <VendorProfile />,
                  },
                ],
              },
            ],
          },
        ],
      },

      // Not Found
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default Routes;
