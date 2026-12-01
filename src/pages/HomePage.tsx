import Container from "../components/Container";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import About from "../components/About";
import Education from "../components/Education";

export function HomePage() {
  return (
    <>
      <Navbar />
      <Container>
        <Hero />
        <Projects />
        <About />
        <Education />
      </Container>
      <Footer />
    </>
  );
}
