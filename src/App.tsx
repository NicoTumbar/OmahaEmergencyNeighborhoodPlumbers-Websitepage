/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import About from './components/About';
import Services from './components/Services';
import EmergencyCTA from './components/EmergencyCTA';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-primary-dark">
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <About />
        <Services />
        <EmergencyCTA />
        <Features />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
