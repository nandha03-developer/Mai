import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Features from "./components/Features";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <main>
      <Header/>
      <Hero/>
      <Services/>
      <Process/>
      <Projects/>
      <Features/>
      <Testimonials/>
      <CTABanner/>
      <Footer />
    </main>
  );
}