
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold">
            Linn Khant Kyaw
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`hover:text-primary transition-colors ${isActive("/") ? "text-primary font-medium" : ""}`}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`hover:text-primary transition-colors ${isActive("/about") ? "text-primary font-medium" : ""}`}
            >
              About
            </Link>
            <Link 
              to="/experience" 
              className={`hover:text-primary transition-colors ${isActive("/experience") ? "text-primary font-medium" : ""}`}
            >
              Experience
            </Link>
            <Link 
              to="/projects" 
              className={`hover:text-primary transition-colors ${isActive("/projects") ? "text-primary font-medium" : ""}`}
            >
              Projects
            </Link>
            <Link 
              to="/certifications" 
              className={`hover:text-primary transition-colors ${isActive("/certifications") ? "text-primary font-medium" : ""}`}
            >
              Certifications
            </Link>
            <Link 
              to="/contact" 
              className={`hover:text-primary transition-colors ${isActive("/contact") ? "text-primary font-medium" : ""}`}
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={toggleMenu}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="container mx-auto px-4 py-2">
            <nav className="flex flex-col space-y-3 py-4">
              <Link 
                to="/" 
                onClick={closeMenu} 
                className={`py-2 hover:text-primary transition-colors ${isActive("/") ? "text-primary font-medium" : ""}`}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                onClick={closeMenu} 
                className={`py-2 hover:text-primary transition-colors ${isActive("/about") ? "text-primary font-medium" : ""}`}
              >
                About
              </Link>
              <Link 
                to="/experience" 
                onClick={closeMenu} 
                className={`py-2 hover:text-primary transition-colors ${isActive("/experience") ? "text-primary font-medium" : ""}`}
              >
                Experience
              </Link>
              <Link 
                to="/projects" 
                onClick={closeMenu} 
                className={`py-2 hover:text-primary transition-colors ${isActive("/projects") ? "text-primary font-medium" : ""}`}
              >
                Projects
              </Link>
              <Link 
                to="/certifications" 
                onClick={closeMenu} 
                className={`py-2 hover:text-primary transition-colors ${isActive("/certifications") ? "text-primary font-medium" : ""}`}
              >
                Certifications
              </Link>
              <Link 
                to="/contact" 
                onClick={closeMenu} 
                className={`py-2 hover:text-primary transition-colors ${isActive("/contact") ? "text-primary font-medium" : ""}`}
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
