import Activities from "./components/Activities";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import VideoSection from "./components/VideoSection";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Intro />
      <VideoSection />
      <Gallery />
      <Activities />
      <Contact />
      <Footer />
    </main>
  );
}
