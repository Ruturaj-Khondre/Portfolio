import React from "react";
import Nav from "./components/Nav";
import Intro from "./components/Intro";
import JourneyTeaser from "./components/JourneyTeaser";
import Projects from "./components/Projects";
import DailyUpdates from "./components/DailyUpdates";
import Skills from "./components/Skills";
import Labs from "./components/Labs";
import Defense from "./components/Defense";
import GlobeSection from "./components/GlobeSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import { getAllPosts } from "@/lib/blog";

export default function Page() {
  const posts = getAllPosts();

  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen bg-[#060608] text-[#f5f2eb] antialiased">
        <Nav />
        <main>
          <Intro />
          <JourneyTeaser />
          <Projects />
          <DailyUpdates posts={posts} />
          <Skills />
          <Labs />
          <Defense />
          <GlobeSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
