import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Marketplace from "@/components/Marketplace";
import Nav from "@/components/Nav";
import Ticker from "@/components/Ticker";
import Why from "@/components/Why";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <HowItWorks />
        <Marketplace />
        <Gallery />
        <Why />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
