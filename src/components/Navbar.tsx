import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { LogOut, Menu, Moon, Scissors, ShoppingBag, Sun, User, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "admin";
  const isClient = user?.role === "client";
  const { itemCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleDark = () => {
    setIsDark((previous) => !previous);
  };

  const links = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Booking", to: "/booking" },
    { label: "Shop", to: "/shop" },
    { label: "Contact", to: "/contact" },
    ...(isAdmin ? [{ label: "Dashboard", to: "/admin" }] : []),
    ...(isClient ? [{ label: "Client", to: "/client" }] : []),
  ];

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `relative text-base font-semibold tracking-wide transition-all duration-300 ${
      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
    } after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-primary after:transition-all after:duration-300 ${
      isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <NavLink to="/" className="flex items-center gap-2">
            <Scissors className="h-6 w-6 text-primary" />
            <span className="text-xl font-serif font-bold text-foreground">
              HairConcept
            </span>
          </NavLink>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClassName}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleDark}
              className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <NavLink
              to="/shop"
              className="relative p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Panier"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </NavLink>
            {user ? (
              <>
                <NavLink
                  to={isAdmin ? "/admin" : "/client"}
                  className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-base text-muted-foreground hover:text-foreground"
                >
                  <User className="h-4 w-4" />
                  {isAdmin ? "Admin" : user.fullName.split(" ")[0]}
                </NavLink>
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-base text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <NavLink
                  to="/auth/login"
                  className="px-4 py-2 border border-border rounded-lg text-base font-semibold text-foreground hover:border-primary/40 transition"
                >
                  Login
                </NavLink>
              </div>
            )}
            <NavLink
              to="/booking"
              className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-base font-semibold hover:opacity-90 transition-opacity"
            >
              Book Now
            </NavLink>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-4 py-4 space-y-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={linkClassName}
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <button onClick={toggleDark} className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              {user ? (
                <button
                  onClick={() => {
                    logout();
                    setIsMobileOpen(false);
                  }}
                  className="px-3 py-2 border border-border rounded-lg text-base font-semibold text-foreground"
                >
                  Logout
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <NavLink to="/auth/login" className="px-3 py-2 border border-border rounded-lg text-base font-semibold text-foreground" onClick={() => setIsMobileOpen(false)}>
                    Login
                  </NavLink>
                </div>
              )}
              <NavLink to="/booking" className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-base font-semibold" onClick={() => setIsMobileOpen(false)}>
                Book Now
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
