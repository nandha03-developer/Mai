"use client";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Toolkit from "./components/Toolkit";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Offcuts from "./components/Offcuts";
import WhyChoose from "./components/WhyChoose";
import Difference from "./components/Difference";
import Blogs from "./components/Blogs";
import Testimonials from "./components/Testimonials";
import ReadyToGetStarted from "./components/ReadyToGetStarted";
import Footer from "./components/Footer";
import AskAIWidget from "./components/AskAIWidget";

export default function Home() {
  return (
    <main className="min-h-screen text-slate-900 font-sans selection:bg-[#FFB703] selection:text-black">
      <Header />
      <Hero />
      <div className="bg-[#020D18]">
        <Services />
        <Toolkit />
        <Process />
        <Projects />
        <Offcuts />
        <WhyChoose />
        <Difference />
        <Blogs />
        <Testimonials />
        <ReadyToGetStarted />
        <Footer />
      </div>
      <AskAIWidget />
    </main>
  );
}