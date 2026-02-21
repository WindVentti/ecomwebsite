import React from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";

const Navbar = ({ cartcount }) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          HobbyLink
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm font-medium hover:text-black/70">
            Home
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-black/70">
            About
          </Link>
          <Link to="/Products" className="text-sm font-medium hover:text-black/70">
            Products
          </Link>
          <Link to="/" className="text-sm font-medium hover:text-black/70">
            About Us
          </Link>

          {/* Cart Button */}
          <Link
            to="/cart"
            className="flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-black hover:text-white transition"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartcount} MyCart
          </Link>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t bg-white md:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-50"
              >
                Home
              </Link>
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-50"
              >
                About
              </Link>
              <Link
                to="/Products"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-50"
              >
                Products
              </Link>
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-50"
              >
                About Us
              </Link>

              <Link
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold"
              >
                <ShoppingCart className="h-4 w-4" />
                {cartcount} MyCart
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;