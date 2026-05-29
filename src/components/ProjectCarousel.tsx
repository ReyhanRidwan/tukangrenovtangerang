/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectCarouselProps {
  id?: string;
  images: string[];
}

export default function ProjectCarousel({ id = 'proj-carousel', images }: ProjectCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoSlide = () => {
    // Clear any previous interval
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    // Set 3 second interval
    timerRef.current = setInterval(() => {
      setDirection('next');
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
  };

  // Autoplay effect
  useEffect(() => {
    startAutoSlide();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [images, index]); // Triggers recreate interval with current active image state

  const handlePrev = () => {
    setDirection('prev');
    setIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    // Timer is reset because dependencies will trigger restartAutoSlide()
  };

  const handleNext = () => {
    setDirection('next');
    setIndex((prevIndex) => (prevIndex + 1) % images.length);
    // Timer is reset because dependencies will trigger restartAutoSlide()
  };

  const slideVariants = {
    initial: (dir: 'next' | 'prev') => ({
      opacity: 0,
      x: dir === 'next' ? 150 : -150,
      scale: 0.95
    }),
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.35, ease: 'easeOut' }
    },
    exit: (dir: 'next' | 'prev') => ({
      opacity: 0,
      x: dir === 'next' ? -150 : 150,
      scale: 0.95,
      transition: { duration: 0.25, ease: 'easeIn' }
    })
  };

  return (
    <div id={id} className="relative w-full flex flex-col items-center gap-4">
      {/* Main Image Viewport */}
      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-lg">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full h-full"
          >
            <img
              src={images[index]}
              alt={`Galeri Detail Proyek - Tukang Renovasi Tangerang Gambar ${index + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Counter Overlay */}
        <div className="absolute bottom-3 right-3 rounded-md bg-zinc-950/70 border border-zinc-800/80 px-2 py-0.5 text-[10px] font-mono tracking-wider text-orange-500">
          {index + 1} / {images.length}
        </div>
      </div>

      {/* Control Buttons (Permanently nested below, no hover requirement) */}
      <div className="flex w-full items-center justify-between px-1">
        {/* Thumbnails to show tracking */}
        <div className="flex items-center gap-1.5">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 'next' : 'prev');
                setIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-6 bg-orange-500' : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
              }`}
              aria-label={`Ke gambar ke-${i + 1}`}
            />
          ))}
        </div>

        {/* Controller arrows */}
        <div className="flex items-center gap-2">
          <button
            id={`${id}-prev`}
            onClick={handlePrev}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-orange-500 hover:text-orange-500 transition-colors focus:outline-none"
            aria-label="Gambar sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            id={`${id}-next`}
            onClick={handleNext}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-orange-500 hover:text-orange-500 transition-colors focus:outline-none"
            aria-label="Gambar berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
