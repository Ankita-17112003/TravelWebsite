import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import "./style.css";
import Location from "./components/Location";
import Destination from "./components/Destination";
import Subscribe from "./components/Subscribe";
import Places from "./components/TourList";
import Services from "./components/Services";
import Trips from "./components/Trips";
import Footer from "./components/Footer";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import TourList from "./components/TourList";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Location />
              <Destination />
              <Subscribe />
              <TourList />
              <Services />
              <Trips />
            </>
          }
        />

        <Route path="/About" element={<About />} />
        <Route
          path="/destination"
          element={
            <>
              <Destination />
              <TourList />
            </>
          }
        />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
