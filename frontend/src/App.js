import React from "react";
import "./App.css";
import "./styles/voqtive.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ProcessFlow from "./components/ProcessFlow";
import SevenLayerFramework from "./components/SevenLayerFramework";
import MissingLink from "./components/MissingLink";
import AIPowered from "./components/AIPowered";
import AboutUs from "./components/AboutUs";
import Industries from "./components/Industries";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <ProcessFlow />
      <SevenLayerFramework />
      <MissingLink />
      <AIPowered />
      <AboutUs />
      <Industries />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
