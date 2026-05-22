import { Nav } from "@/components/Nav";
import { StructuredData } from "@/components/StructuredData";
import { Hero } from "@/components/sections/Hero";
import { Synopsis } from "@/components/sections/Synopsis";
import { Watch } from "@/components/sections/Watch";
import { Cast } from "@/components/sections/Cast";
import { Crew } from "@/components/sections/Crew";
import { Sponsors } from "@/components/sections/Sponsors";
import { Acknowledgments } from "@/components/sections/Acknowledgments";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Synopsis />
        <Watch />
        <Cast />
        <Crew />
        <Sponsors />
        <Acknowledgments />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
