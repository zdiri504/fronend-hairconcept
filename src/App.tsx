import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AdminLayout from "./admin/components/AdminLayout";
import DashboardPage from "./admin/dashboard/DashboardPage";
import PlanningPage from "./admin/planning/PlanningPage";
import ProductsManagementPage from "./admin/products/ProductsManagementPage";
import ServicesManagementPage from "./admin/services/ServicesManagementPage";
import UsersManagementPage from "./admin/users/UsersManagementPage";
import AdminRoute from "./components/AdminRoute";
import PrivateRoute from "./components/PrivateRoute";
import SiteLayout from "./components/SiteLayout";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import BookingPage from "./pages/BookingPage";
import ClientSpacePage from "./pages/ClientSpacePage";
import Contact from "./pages/Contact";
import ForgotPasswordAdmin from "./pages/ForgotPasswordAdmin.jsx";
import ForgotPasswordClient from "./pages/ForgotPasswordClient";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound.tsx";
import RegisterPage from "./pages/RegisterPage";
import ResetPassword from "./pages/ResetPassword";
import ResetPasswordAdmin from "./pages/ResetPasswordAdmin.jsx";
import ResetPasswordClient from "./pages/ResetPasswordClient";
import ServicesPage from "./pages/ServicesPage";
import Shop from "./pages/Shop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route element={<SiteLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/auth/login" element={<LoginPage />} />
                <Route path="/auth/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/forgot-password-admin" element={<ForgotPasswordAdmin />} />
                <Route path="/reset-password-admin" element={<ResetPasswordAdmin />} />
                <Route path="/auth/admin-login" element={<Navigate to="/auth/login" replace />} />
                <Route path="/auth/client/forgot-password" element={<ForgotPasswordClient />} />
                <Route path="/auth/client/reset-password" element={<ResetPasswordClient />} />
                <Route path="/auth/admin/forgot-password" element={<ForgotPasswordAdmin />} />
                <Route path="/auth/admin/reset-password" element={<ResetPasswordAdmin />} />

                <Route element={<PrivateRoute />}>
                  <Route path="/client" element={<ClientSpacePage />} />
                </Route>

                <Route element={<AdminRoute />}>
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<DashboardPage />} />
                    <Route path="planning" element={<PlanningPage />} />
                    <Route path="services" element={<ServicesManagementPage />} />
                    <Route path="products" element={<ProductsManagementPage />} />
                    <Route path="users" element={<UsersManagementPage />} />
                  </Route>
                </Route>
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
