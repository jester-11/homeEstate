import Header from "./section/Header";
import "./App.css";
import Hero from "./section/Hero";
import Info from "./section/Info";
import Listing from "./section/Listing";
import Gallery from "./section/Gallery";
import Brand from "./section/Brand";
import Services from "./section/Services";
import Profile from "./section/Profile";
import Contact from "./section/Contact";
import Footer from "./section/Footer";
import FAQ from "./section/FAQ";

const App = () => {
  return (
    <div className="appContainer" id="home">
      <Header />
      <div style={{ position: "relative" }}>
        <Hero />
        <Listing />
      </div>
      <Info />
      <Gallery />
      <Brand />
      <Services />
      <Profile />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
