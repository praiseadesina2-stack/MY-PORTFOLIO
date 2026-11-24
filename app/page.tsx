import Navbar from '../components/Navbar';
import Hero from '../components/sections/Hero';
import MarqueeDivider from '../components/sections/MarqueeDivider';
import About from '../components/sections/About';
import Work from '../components/sections/Work';
import Toolkit from '../components/sections/Toolkit';
import Code from '../components/sections/Code';
import Wins from '../components/sections/Wins';
import Timeline from '../components/sections/Timeline';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#EFECE6] text-[#0A0A0B] selection:bg-[#E3242B] selection:text-white relative">
      {/* Floating Sticky Neo-Brutalist Navbar */}
      <Navbar />

      {/* 00 / HERO: Monumental Typography, Echo Layer, Interactive Mascot, Rotating Card Fan */}
      <Hero />

      {/* TORN-EDGE MARQUEE DIVIDER (-2deg black ripped-paper ribbon) */}
      <MarqueeDivider />

      {/* 01 / ABOUT: 3-Column Grid (Figma Bounding Box, Hello & Education Pill, 4x2 Skills & Experience) */}
      <About />

      {/* 02 / WORK: Full-Bleed Matte Black Showcase (Paylance, Afrizend, MyNoteQuest, CampusSecure) */}
      <Work />

      {/* 03 / TOOLKIT: Full-Bleed Red with Interactive 3D Parallax Glass/Glossy Cubes */}
      <Toolkit />

      {/* 04 / CODE: COMMITTED (literally), Stats, Glowing Heatmap, Pinned Repos */}
      <Code />

      {/* 05 / WINS: Trophy Shelf, 2x2 Event Ticket Stubs with Radial Notches & Barcodes */}
      <Wins />

      {/* 06 / TIMELINE: STILL IN THE making., Full-Width Red Milestone Track */}
      <Timeline />

      {/* FOOTER: Editorial Callout, One-Click Email Copy, Live Lagos WAT Clock, Socials */}
      <Footer />
    </main>
  );
}
