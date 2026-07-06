import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Process } from './components/sections/Process';
import { Pricing } from './components/sections/Pricing';
import { Footer } from './components/sections/Footer';
import { SmoothScroll } from './components/ui/SmoothScroll';
import { Noise } from './components/ui/Noise';
import { Preloader } from './components/ui/Preloader';

export default function App() {
  return (
    <SmoothScroll>
      <div className="bg-bg text-text-primary min-h-screen selection:bg-accent selection:text-white font-body relative">
        <Preloader />
        <Noise />

        <Navbar />
        
        <main>
          <Hero />
          <Services />
          <Process />
          <Pricing />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
