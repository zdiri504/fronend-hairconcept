import { Navigate, Outlet, useLocation } from "react-router-dom";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";

const GUEST_ALLOWED_PATHS = new Set([
  "/",
  "/auth/login",
  "/auth/admin-login",
  "/auth/register",
  "/forgot-password",
  "/reset-password",
  "/forgot-password-admin",
  "/reset-password-admin",
  "/auth/client/forgot-password",
  "/auth/client/reset-password",
  "/auth/admin/forgot-password",
  "/auth/admin/reset-password",
]);

const SiteLayout = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user && !GUEST_ALLOWED_PATHS.has(location.pathname)) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {user && <Navbar />}
      <Outlet />
      <Footer />
    </div>
  );
};

export default SiteLayout;
