import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Services from "../components/Services"
import About from "../components/About"
import Insights from "../components/Insights"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <About />
        <Insights />
      </main>

      <Footer />
    </>
  );
}