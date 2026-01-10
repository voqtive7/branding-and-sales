import React from "react";
import "./App.css";
import "./styles/voqtive.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SevenLayerFramework from "./components/SevenLayerFramework";
import MissingLink from "./components/MissingLink";
import AIPowered from "./components/AIPowered";
import Industries from "./components/Industries";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <SevenLayerFramework />
      <MissingLink />
      <AIPowered />
      <Industries />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
