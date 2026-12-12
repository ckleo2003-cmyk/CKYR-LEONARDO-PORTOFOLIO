import { Accounts } from "./components/Accounts";
import { FocusAreas } from "./components/FocusAreas";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LiveWork } from "./components/LiveWork";
import { Process } from "./components/Process";
import { Rates } from "./components/Rates";
import { Services } from "./components/Services";
import { Tools } from "./components/Tools";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FocusAreas />
        <Accounts />
        <Services />
        <Process />
        <Tools />
        <LiveWork />
        <Rates />
      </main>
      <Footer />
    </>
  );
}
