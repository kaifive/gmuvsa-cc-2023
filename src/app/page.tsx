import { Nav } from "@/components/Nav";
import { StructuredData } from "@/components/StructuredData";
import { Hero } from "@/components/sections/Hero";
import { Synopsis } from "@/components/sections/Synopsis";
import { Schedule } from "@/components/sections/Schedule";
import { Cast } from "@/components/sections/Cast";
import { Scenes } from "@/components/sections/Scenes";
import { Performances } from "@/components/sections/Performances";
import { FAQ } from "@/components/sections/FAQ";
import { Sponsors } from "@/components/sections/Sponsors";
import { Acknowledgments } from "@/components/sections/Acknowledgments";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Synopsis />
        <Schedule />
        <Cast />
        <Scenes />
        <Performances />
        <FAQ />
        <Sponsors />
        <Acknowledgments />
      </main>
      <Footer />
    </>
  );
}
