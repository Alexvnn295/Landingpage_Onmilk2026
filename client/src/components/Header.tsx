import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

/**
 * Header Component - Navigation chính
 * Design: Modern Enterprise Dashboard
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  const navItems = [
    { label: "Trang Chủ", href: "/", key: "home" },
    { label: "Sản Phẩm", href: "/product", key: "product" },
    { label: "Q&A", href: "/#qa", key: "qa" },
  ];

  const isActive = (href: string, key: string) => {
    if (key === "home" && location === "/") return true;
    if (key === "product" && location === "/product") return true;
    return false;
  };

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.key === "qa") {
      // If already on homepage, just scroll to Q&A section
      if (location === "/") {
        document.getElementById("qa-section")?.scrollIntoView({ behavior: "smooth" });
      } else {
        setLocation("/");
        setTimeout(() => {
          document.getElementById("qa-section")?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    } else {
      setLocation(item.href);
    }
  };

  const handleCtaClick = () => {
    if (location === "/product") {
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setLocation("/product");
      setTimeout(() => {
        document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="container py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white font-poppins font-bold text-sm">O</span>
            </div>
            <span className="font-poppins font-bold text-lg text-foreground hidden sm:inline">
              OnMilk
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item)}
                className={`font-sans font-medium transition-colors ${
                  isActive(item.href, item.key)
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-gray-600 hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <button
            onClick={handleCtaClick}
            className="hidden sm:block bg-primary hover:bg-primary/90 text-white font-sans font-semibold px-6 py-2 rounded-lg transition-colors"
          >
            Yêu Cầu Tư Vấn
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-border pt-4">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  handleNavClick(item);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left font-sans font-medium px-3 py-2 rounded-lg transition-colors ${
                  isActive(item.href, item.key)
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-secondary"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                handleCtaClick();
                setIsMenuOpen(false);
              }}
              className="w-full bg-primary hover:bg-primary/90 text-white font-sans font-semibold px-3 py-2 rounded-lg transition-colors mt-2"
            >
              Yêu Cầu Tư Vấn
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
