import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Stack from "@/components/Stack";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import PageSpotlight from "@/components/PageSpotlight";

export default function Home() {
  return (
    <>
      <PageSpotlight />
      <Nav />
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop overflow-x-hidden">
        <Hero />
        <Stats />
        <Stack />
        <Experience />
        <Projects />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
