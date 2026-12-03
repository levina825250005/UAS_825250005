import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Preloader from "./components/Preloader.jsx";
import Topbar from "./components/Topbar.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import ScrollTop from "./components/ScrollTop.jsx";
import CallToAction from "./components/home/CallToAction.jsx";
import GoogleMaps from "./components/home/GoogleMaps.jsx";
import Home from "./pages/Home.jsx";
import HomeTwo from "./pages/HomeTwo.jsx";
import OurYachts from "./pages/OurYachts.jsx";
import PopularDestinations from "./pages/PopularDestinations.jsx";
import DestinationsDetails from "./pages/DestinationsDetails.jsx";
import BlogGridPage from "./pages/BlogGrid.jsx";
import Contact from "./pages/Contact.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  // 3 halaman baru tidak memakai Google Maps & CallToAction (sesuai desain)
  const subPages = ["/our-yachts", "/popular-destinations", "/destinations-details", "/blog-grid", "/contact"];
  const isSubPage = subPages.includes(location.pathname);

  return (
    <>
      <Preloader />
      <ScrollToTop />
      <Topbar />
      <Navbar />
      <main key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home-two" element={<HomeTwo />} />
          <Route path="/our-yachts" element={<OurYachts />} />
          <Route path="/popular-destinations" element={<PopularDestinations />} />
          <Route path="/destinations-details" element={<DestinationsDetails />} />
          <Route path="/blog-grid" element={<BlogGridPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isSubPage && <GoogleMaps />}
      {!isSubPage && <CallToAction />}
      <Footer />
      <ScrollTop />
      <ChatWidget />
    </>
  );
}