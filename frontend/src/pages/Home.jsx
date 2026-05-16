import React from "react";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Features from "../components/Feature";
import Stats from "../components/StatsCounter";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

export const Home = () => {
  return (
    <div className="">
      <Hero />
      <Marquee />
      <Features />
      <Stats />
      <About />
      <Testimonials />
      <CTA />
    </div>
  );
};
