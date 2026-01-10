import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import lynkitLogo from "@/assets/lynkit-logo.png";

const navItems = [
  { label: "PRODUCTS", href: "#products" },
  { label: "FOR ENTERPRISE", href: "#enterprise" },
  { label: "COMPANY", href: "#company" },
  { label: "KNOWLEDGE BANK", href: "#knowledge" },
  { label: "API", href: "#api" },
  { label: "PATENTS", href: "#patents" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-background"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img src={lynkitLogo} alt="Lynkit - Orchestrating Efficiency" className="h-10 md:h-12 w-auto" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-sm font-medium transition-colors duration-300 hover:text-primary text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Contact Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden lg:block bg-primary text-primary-foreground px-6 py-2 font-semibold text-sm rounded transition-all duration-300 hover:brightness-110"
        >
          CONTACT US
        </motion.button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-foreground"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden mt-4 bg-background/95 backdrop-blur-sm rounded-lg p-4"
        >
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="block py-3 text-sm font-medium transition-colors duration-300 hover:text-primary text-foreground"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button className="mt-4 w-full bg-primary text-primary-foreground px-6 py-3 font-semibold text-sm rounded">
            CONTACT US
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
