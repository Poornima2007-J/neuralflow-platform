import "./index.css";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoTicker from "./components/LogoTicker";
import BentoFeatures from "./components/BentoFeatures";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Loader />
      <div className="page-enter">
        <Navbar />
        <main id="main-content">
          <Hero />
          <LogoTicker />
          <BentoFeatures />
          <Pricing />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </>
  );
}
