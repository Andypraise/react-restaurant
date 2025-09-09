import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./page/Home/Home";
import About from "./page/About/About";
import Offer from "./page/Offer/Offer";
import Menu from "./page/Menu/Menu";
import News from "./page/News/News";
import Gallery from "./page/Gallery/Gallery";
import "./App.css";
import Contact from "./page/Contact/Contact";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Offer />
      <Menu />
      <News />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
