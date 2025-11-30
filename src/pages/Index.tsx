
import { Toaster } from "@/components/ui/toaster";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "./Home";

// This component acts as the layout wrapper for the application
const Index = () => {
  const location = useLocation();
  const isRootPath = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {isRootPath ? <Home /> : <Outlet />}
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default Index;
