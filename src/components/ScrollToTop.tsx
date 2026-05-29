/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ScrollToTopProps {
  activePage: string;
}

export default function ScrollToTop({ activePage }: ScrollToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  // Challenge resolved: Reset scroll immediately to the very top on Page (tab) change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant', // Instant to avoid slow-scroll jank across multi-page views
    });
  }, [activePage]);

  // Track scroll position to show / hide floating action button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="btn-scroll-to-top"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-orange-600/30 bg-zinc-900/90 text-orange-500 shadow-lg shadow-orange-950/20 backdrop-blur-md transition-colors hover:bg-orange-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-orange-600"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
