import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StrategicPivot from "./components/StrategicPivot";
import Faculty from "./components/Faculty";
import Curriculum from "./components/Curriculum";
import Footer from "./components/Footer";
import StickyCTA from "./components/StickyCTA";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <StrategicPivot />
        <Faculty />
        <Curriculum />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
