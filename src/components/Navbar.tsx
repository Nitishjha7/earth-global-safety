import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Home", href: isHome ? "#home" : "/" },
    { label: "Products", href: "/products" },
    { label: "Installation", href: isHome ? "#installation" : "/#installation" },
    { label: "Brands", href: isHome ? "#brands" : "/#brands" },
    { label: "About", href: isHome ? "#about" : "/#about" },
    { label: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-card/90 backdrop-blur-2xl border-b border-border shadow-lg shadow-black/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2.5 font-display font-bold text-xl">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
          >
            <Shield className="w-5 h-5 text-white" />
          </motion.div>
          <span className={`transition-colors duration-300 ${scrolled ? "text-foreground" : "text-white"}`}>
            Earth Global <span className="text-primary">Safety</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l, i) => (
            <motion.div
              key={l.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.4 }}
            >
              {l.href.startsWith("/") && !l.href.startsWith("/#") ? (
                <Link
                  to={l.href}
                  className={`text-sm font-medium transition-colors duration-300 relative group ${
                    scrolled ? "text-muted-foreground hover:text-primary" : "text-white/70 hover:text-white"
                  }`}
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full rounded-full" />
                </Link>
              ) : (
                <a
                  href={l.href}
                  className={`text-sm font-medium transition-colors duration-300 relative group ${
                    scrolled ? "text-muted-foreground hover:text-primary" : "text-white/70 hover:text-white"
                  }`}
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full rounded-full" />
                </a>
              )}
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <a href={isHome ? "#contact" : "/#contact"}>
              <Button size="sm" className="shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300">
                Get Free Quote
              </Button>
            </a>
          </motion.div>
        </div>

        <button
          className={`md:hidden transition-colors duration-300 ${scrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={open ? "close" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-card/95 backdrop-blur-2xl border-b border-border"
          >
            <div className="px-6 py-4 space-y-1">
              {links.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {l.href.startsWith("/") && !l.href.startsWith("/#") ? (
                    <Link
                      to={l.href}
                      className="block py-2.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href={l.href}
                      className="block py-2.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </a>
                  )}
                </motion.div>
              ))}
              <div className="pt-3 pb-1">
                <a href={isHome ? "#contact" : "/#contact"}>
                  <Button size="sm" className="w-full">Get Free Quote</Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
