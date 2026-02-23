import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SlideShow from "../components/sections/SlideShow";
import BrandsScreen from "../components/sections/BrandsScreen";
import OfferSec from "../components/sections/OfferSec";
import Offerdiv from "../components/sections/Offerdiv";
import NewArivval from "../components/sections/NewArivval";
import MensCategory from "../components/sections/MensCategory";
import WomensCategory from "../components/sections/WomensCategory";
import Limelight from "../components/sections/Limelight";
import Feedback from "../components/sections/Feedback";

export default function Home() {
  return (
    <>
      <Header />
      <SlideShow />
      <OfferSec />
      <NewArivval />
      <Offerdiv />
      <MensCategory />
      <WomensCategory />
      <BrandsScreen />
      <Limelight />
      <Feedback />
      <Footer />
    </>
  );
}
