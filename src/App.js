import React from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import EventDetails from "./components/event_details";
import CallToAction from "./components/calltoaction";
import Schedule from "./components/schedule";
import Speakers from "./components/speakers";
import "./App.css";
function App() {
  return (
    <>
    <h1>Event Landing Page</h1>
    <Header/>
    <Footer/>
    <EventDetails/>
    <CallToAction/>
    <Speakers/>
    <Schedule/>
    </>
  );
}

export default App; 
