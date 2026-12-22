import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "@/components/ui/Footer";
import Navbar from "@/components/ui/Navbar";
import Home from "@/pages/Home";

export default function App() {
  const { pathname, hash, key } = useLocation();

  // Scroll to the linked section, or to the top on a new page
  useEffect(() => {
    // The short delay lets the mobile menu close and release its scroll lock
    const timer = setTimeout(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    }, 350);
    return () => clearTimeout(timer);
  }, [pathname, hash, key]);

  return (
    <>
      <Navbar />
      <div className="h-20"></div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<p className="container">Page not found.</p>} />
      </Routes>
      <Footer />
    </>
  );
}
