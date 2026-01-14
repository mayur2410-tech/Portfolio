// app/page.tsx
"use client";
import dynamic from "next/dynamic";
import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Youtube from "./components/Youtube";
import Contact from "./components/Contact";

// export const dynamic = "force-static";

export default function Home() {
  return (
    <main className="relative">
  <Header />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Youtube />
      <Contact />
    </main>
  );
}