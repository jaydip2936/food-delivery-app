
import { useState, useEffect } from "react";

import {
  Utensils,
  ShoppingCart,
  Home,
  ClipboardList,
  UserRound,
  LogOut,
  Menu as MenuIcon,
  X,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useCart } from "../context/useCart";

function Navbar() {
  const { cartCount } = useCart();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Get logged-in user
  useEffect(() => {
    const updateUser = () => {
      try {
        const savedUser = localStorage.getItem("user");
        setUser(savedUser ? JSON.parse(savedUser) : null);
      } catch {
        setUser(null);
      }
    };

    updateUser();

    window.addEventListener("userLogin", updateUser);
    window.addEventListener("userLogout", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("userLogin", updateUser);
      window.removeEventListener("userLogout", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, [location.pathname]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setMobileMenu(false);

    window.dispatchEvent(new Event("userLogout"));
    navigate("/");
  };

  const firstLetter = user?.name?.trim()?.charAt(0)?.toUpperCase();

  // Navigation links
  const navLinks = [
    { name: "Home", href: "/home", icon: Home },
    { name: "Menu", href: "/menu", icon: Utensils },
    { name: "My Orders", href: "/myorders", icon: ClipboardList },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  // Mobile navigation
  const mobileLinks = [
    { name: "Home", href: "/home", icon: Home },
    { name: "Menu", href: "/menu", icon: Utensils },
    { name: "Cart", href: "/cart", icon: ShoppingCart },
    { name: "Orders", href: "/myorders", icon: ClipboardList },
    {
      name: user ? "Profile" : "Login",
      href: user ? "/myorders" : "/",
      icon: UserRound,
    },
  ];

  return (
    <>
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-[#fff8ed] border-b border-[#eadbc8] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center h-20">

            {/* Logo */}
            <Link to="/home" className="flex items-center gap-3">
              <div className="bg-[#e87916] p-3 rounded-2xl shadow-md">
                <Utensils size={24} className="text-white" />
              </div>

              <div>
                <h1 className="text-xl md:text-2xl font-extrabold text-[#382012]">
                  Food<span className="text-[#e87916]">Zone</span>
                </h1>

                <p className="text-xs text-[#8b6547]">
                  Delicious food, happy mood!
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => {
                const active = location.pathname === link.href;

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`font-semibold transition ${
                      active
                        ? "text-[#e87916]"
                        : "text-[#513626] hover:text-[#e87916]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Right Side */}
            <div className="hidden md:flex items-center gap-4">

              {/* Cart */}
              <Link
                to="/cart"
                className="relative bg-[#f3e4d0] p-3 rounded-full text-[#5b3520] hover:bg-[#e8c9a7] transition"
              >
                <ShoppingCart size={22} />

                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#e87916] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Login or Profile */}
              {user && firstLetter ? (
                <div className="flex items-center gap-3">
                  <div
                    title={user.name}
                    className="w-10 h-10 rounded-full bg-[#e87916] text-white flex items-center justify-center font-bold"
                  >
                    {firstLetter}
                  </div>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-[#a63e19] text-white px-5 py-2.5 rounded-full hover:bg-[#7e2d10] transition"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/"
                  className="flex items-center gap-2 bg-[#e87916] text-white px-5 py-2.5 rounded-full hover:bg-[#c65d0c] transition"
                >
                  <UserRound size={18} />
                  Login
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden bg-[#f3e4d0] text-[#5b3520] p-3 rounded-full"
              aria-label="Toggle menu"
            >
              {mobileMenu ? <X size={23} /> : <MenuIcon size={23} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenu && (
          <div className="md:hidden bg-[#fff8ed] px-5 py-4 border-t border-[#eadbc8]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setMobileMenu(false)}
                className="block py-3 font-semibold text-[#513626] hover:text-[#e87916]"
              >
                {link.name}
              </Link>
            ))}

            {user ? (
              <div className="mt-3 border-t border-[#eadbc8] pt-4">
                <p className="font-semibold text-[#513626] mb-3">
                  Welcome, {user.name}
                </p>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-[#a63e19] text-white px-5 py-3 rounded-xl"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/"
                onClick={() => setMobileMenu(false)}
                className="flex items-center gap-2 bg-[#e87916] text-white px-5 py-3 rounded-xl mt-3"
              >
                <UserRound size={18} />
                Login
              </Link>
            )}
          </div>
        )}
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#fff8ed] border-t border-[#eadbc8] shadow-[0_-4px_15px_rgba(0,0,0,0.08)]">
        <div className="flex justify-around items-center px-2 py-2">
          {mobileLinks.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.href;

            return (
              <Link
                key={link.name}
                to={link.href}
                className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition ${
                  active ? "text-[#e87916]" : "text-[#8b6547]"
                }`}
              >
                <div className="relative">
                  <Icon size={22} />

                  {link.name === "Cart" && cartCount > 0 && (
                    <span className="absolute -top-2 -right-3 bg-[#e87916] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>

                <span className="text-[11px] font-semibold">
                  {link.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Navbar;
