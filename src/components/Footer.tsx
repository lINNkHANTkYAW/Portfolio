
import { Github, Linkedin, Mail, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Linn Khant Kyaw</h3>
            <p className="text-muted-foreground mb-4">
              Computer Science Student | Software Developer | Tech Enthusiast
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/lINNkHANTkYAW"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/linn-khant-kyaw-411053225/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:linnkhantk68@gmail.com"
                className="hover:text-primary transition-colors"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100072056596137&mibextid=ZbWKwL"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link>
              </li>
              <li>
                <Link to="/experience" className="text-muted-foreground hover:text-primary transition-colors">Experience</Link>
              </li>
              <li>
                <Link to="/projects" className="text-muted-foreground hover:text-primary transition-colors">Projects</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-muted-foreground mb-2">
              <span className="font-medium">Email:</span> linnkhantk68@gmail.com
            </p>
            <p className="text-muted-foreground mb-2">
              <span className="font-medium">Phone:</span> +959751303275
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium">Location:</span> Yangon, Myanmar
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Linn Khant Kyaw. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
