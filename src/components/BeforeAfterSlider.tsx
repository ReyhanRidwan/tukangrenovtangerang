/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';
import { Sparkles, Eye } from 'lucide-react';

interface BeforeAfterSliderProps {
  id?: string;
  beforeSrc: string;
  afterSrc: string;
  heightClass?: string; // Optional custom height, default is aspect-video
}

export default function BeforeAfterSlider({ id = 'ba-slider', beforeSrc, afterSrc, heightClass = 'aspect-[16/10]' }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  // Turn off drag event on mouse up
  useEffect(() => {
    const handleMouseUpGlobal = () => {
      setIsDragging(false);
    };
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUpGlobal);
      window.addEventListener('touchend', handleMouseUpGlobal);
    }
    return () => {
      window.removeEventListener('mouseup', handleMouseUpGlobal);
      window.removeEventListener('touchend', handleMouseUpGlobal);
    };
  }, [isDragging]);

  return (
    <div
      id={id}
      ref={containerRef}
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 select-none shadow-xl`}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Background layer) */}
      <img
        src={afterSrc}
        alt="Foto Sesudah Renovasi - Tukang Renovasi Tangerang"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Before Image (Cropped foreground layer) */}
      <div
        className="absolute inset-0 w-full overflow-hidden"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img
          src={beforeSrc}
          alt="Foto Sebelum Renovasi - Tukang Renovasi Tangerang"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ width: containerRef.current?.getBoundingClientRect().width }}
        />
      </div>

      {/* Floating Labels */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 rounded-full bg-zinc-950/80 px-3 py-1 text-[10px] font-bold tracking-wider text-zinc-400 backdrop-blur-sm border border-zinc-800">
        <Eye className="h-3 w-3" />
        SEBELUM
      </div>
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 rounded-full bg-orange-600/90 px-3 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-sm shadow-md">
        <Sparkles className="h-3 w-3" />
        SESUDAH
      </div>

      {/* Drag Handler Line & Icon */}
      <div
        className="absolute bottom-0 top-0 z-20 w-0.5 cursor-ew-resize bg-orange-500"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 cursor-ew-resize items-center justify-center rounded-full bg-zinc-950 border border-orange-500 text-orange-500 shadow-md">
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
            <path d="M8 7l-5 5 5 5V7zm8 0v10l5-5-5-5z" />
          </svg>
        </div>
      </div>

      {/* Custom Overlay Hint on Hover */}
      <div className="absolute bottom-3 left-1/2 z-15 -translate-x-1/2 rounded-full bg-zinc-950/70 px-4 py-1 text-[10px] text-zinc-300 backdrop-blur-md border border-zinc-800/50 pointer-events-none">
        Geser garis tengah untuk melihat perbedaan
      </div>
    </div>
  );
}
