/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageSquare, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Lazy-like modular pages
import Home from './pages/Home';
import Projects from './pages/Projects';
import Services from './pages/Services';
import AboutUs from './pages/AboutUs';
import FAQPage from './pages/FAQPage';
import Contact from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  const waLink = "https://wa.me/6281388671185?text=Halo%20Tukang%20Renovasi%20Tangerang%2C%2520saya%2520tertarik%2520berkomunikasi%2520mengenai%2520proyek%2520konstruksi%2520rumah.";

  // Dynamic Page Renderer with motion wrappers for ultra smooth content transition effects
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'projects':
        return <Projects />;
      case 'services':
        return <Services />;
      case 'about':
        return <AboutUs />;
      case 'faq':
        return <FAQPage />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  const pageTransitionVariants = {
    initial: {
      opacity: 0,
      y: 10,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1], // Custom premium ease-out bezier curve
      },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.25,
        ease: 'easeIn',
      },
    },
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-zinc-950 text-zinc-100 selection:bg-orange-600 selection:text-white">
      
      {/* 1. Header Navigation Bar */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* 2. Primary Page Viewer Layout */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        <AnimatePresence mode="wait" initial={true}>
          <motion.div
            key={activePage}
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Footer Section */}
      <Footer setActivePage={setActivePage} />

      {/* 4. Global Smooth Reset Scroll Manager */}
      <ScrollToTop activePage={activePage} />

      {/* 5. Floating Interactive Assistance Whatsapp Widget */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3, duration: 0.5 }}
        className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-2 group"
      >
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center gap-2 rounded-full border border-orange-500/20 bg-zinc-900/90 pl-4 pr-5 text-xs font-bold uppercase tracking-wider text-white shadow-xl shadow-orange-950/20 backdrop-blur-md transition-all duration-300 hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
          </span>
          <span>Mandor Online WA</span>
          <ArrowRight className="h-4.5 w-4.5 shrink-0 transition-transform group-hover:translate-x-1" />
        </a>
      </motion.div>

    </div>
  );
}

