// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import Hero from "./sections/Hero.jsx";
import Pricing from "./sections/Pricing.jsx";
import WhyChoose from "./sections/WhyChoose.jsx";
import Services from "./sections/Services.jsx";
import Gallary from "./sections/Gallary.jsx";
import Testimonial from "./sections/Testimonial.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";

import Signup from "./sections/Signup.jsx"; // 👈 apka signup page

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <WhyChoose />
      <Pricing />
      <Services />
      <Gallary />
      <Testimonial />
      <Contact />
      <Footer />
    </>
  );
};

const App = () => {
  return (
      <Routes>
        <Route path="/" element={<Home />} /> {/* Home page */}
        <Route path="/signup" element={<Signup />} /> {/* Signup page */}
      </Routes>
  );
};

export default App;
