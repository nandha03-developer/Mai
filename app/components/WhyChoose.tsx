"use client";
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";

interface Trader {
  id: number;
  name: string;
  href: string;
  img: string | null;
  initials: string | null;
}

          // Traders Data

const TRADERS: Trader[] = [
  {
    id: 1,
    name: "Mohamad ALMUSTAFA",
    href: "/profile/uk/london/rgstoneworktops",
    img: "https://d2iyhd3v3rvz2k.cloudfront.net/traders/profileImages/1784718781052-DP_Banner.jpg",
    initials: null,
  },
  {
    id: 2,
    name: "Lloyd Wilkinson",
    href: "/profile/lloydwilkinson-2673",
    img: null,
    initials: "LW",
  },
  {
    id: 3,
    name: "Mahmood Darr",
    href: "/profile/mahmooddarr-4919",
    img: null,
    initials: "MD",
  },
  {
    id: 4,
    name: "Driss El Aissati",
    href: "/profile/drissel-aissati-2576",
    img: null,
    initials: "DE",
  },
  {
    id: 5,
    name: "Lewis Dawson",
    href: "/profile/lewisdawson-2012",
    img: null,
    initials: "LD",
  },
  {
    id: 6,
    name: "Carl Kimpton",
    href: "/profile/carlkimpton-8487",
    img: null,
    initials: "CK",
  },
  {
    id: 7,
    name: "Daniel Magill",
    href: "/profile/danielmagill-6685",
    img: null,
    initials: "DM",
  },
  {
    id: 8,
    name: "Nicholas Chaplin",
    href: "/profile/nicholaschaplin-3857",
    img: null,
    initials: "NC",
  },
  {
    id: 9,
    name: "Barry Barua",
    href: "/profile/barrybarua-4756",
    img: null,
    initials: "BB",
  },
  {
    id: 10,
    name: "Eamon Mc Loughlin",
    href: "/profile/eamonmc-loughlin-4107",
    img: null,
    initials: "EM",
  },
];

export default function WhyChoose() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const total = TRADERS.length;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);


  // Keyboard navigation support

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);


  // Drag End handler for touch / mouse swipe support

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) {
      handleNext();
    } else if (info.offset.x > swipeThreshold) {
      handlePrev();
    }
  };

  // Helper function to calculate position relative to current active center card
  const getCardStyle = (index: number) => {
    let diff = index - activeIndex;

    // Handle circular array wrapping for infinite carousel effect
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const absDiff = Math.abs(diff);

    // Horizontal spacing between cards with distinct gaps matching reference
    const xOffset = diff * 285;

    // Vertical offsets creating a distinct wave drop for side cards relative to center
    let yOffset = 0;
    if (diff === 0) yOffset = -25;      // Peak center card (highest)
    else if (diff === -1) yOffset = 30; // Left step 1 (dropped down)
    else if (diff === 1) yOffset = 25;  // Right step 1 (dropped down)
    else if (diff === -2) yOffset = 65; // Left step 2 (further down)
    else if (diff === 2) yOffset = 60;  // Right step 2 (further down)
    else yOffset = 95;

    // Scale and opacity effects
    
    const scale = 1;
    const opacity = absDiff > 2 ? 0 : 1;
    const zIndex = 50 - absDiff * 10;

    return {
      x: xOffset,
      y: yOffset,
      scale: scale,
      opacity: opacity,
      zIndex: zIndex,
      isVisible: absDiff <= 2,
    };
  };

  return (
    <section className="relative px-4 sm:px-8 xl:px-16 w-full bg-[#F2F6FB] font-[var(--font-montserrat)] pt-6 pb-12 overflow-hidden select-none z-0">
      <div className="text-center max-w-[1400px] mx-auto">


        {/* -----------------------Header Section---------------------- */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[#222222] w-full space-y-3 mb-6 px-4"
        >
          <p className="text-xs md:text-sm font-semibold text-[#1F5CAC] uppercase tracking-wider">
            TRUSTED BY HOMEOWNERS
          </p>
          <h2 className="text-2xl md:text-4xl font-extrabold text-[#222222]">
            Why Choose MAI
          </h2>
          <p className="text-sm md:text-base text-gray-500 max-w-4xl mx-auto leading-relaxed">
            Every trader on MAI is verified, rated, and ready to work, so you get competitive bids from qualified professionals, not random strangers.
          </p>
        </motion.div>


        {/* ------------------Carousel Container------------------------- */}

        <div className="relative h-[460px] md:h-[500px] w-full flex items-center justify-center overflow-visible pt-4">
          <motion.div
            className="relative w-full h-full flex items-center justify-center"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
          >
            {TRADERS.map((trader, index) => {
              const cardState = getCardStyle(index);

              if (!cardState.isVisible && !isMobile) return null;

              return (
                <motion.div
                  key={trader.id}
                  className="absolute cursor-pointer touch-none"
                  initial={false}
                  animate={{
                    x: cardState.x,
                    y: cardState.y,
                    scale: cardState.scale,
                    opacity: cardState.opacity,
                    zIndex: cardState.zIndex,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 25,
                    mass: 0.8,
                  }}
                  whileHover={{
                    scale: cardState.scale * 1.03,
                    transition: { duration: 0.2 },
                  }}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Trader card for ${trader.name}`}
                  role="button"
                  tabIndex={0}
                  suppressHydrationWarning
                >
                  <div className="relative w-[220px] sm:w-[240px] lg:w-[255px] h-[350px] lg:h-[390px] rounded-2xl overflow-hidden shadow-lg border border-white/20 bg-gradient-to-b from-[#D3D8E0] via-[#E4E9F0] to-[#C3CBD6] transition-shadow duration-300 hover:shadow-xl">
                    {trader.img ? (
                      <Image
                        alt={`Profile photo of trader ${trader.name}`}
                        src={trader.img}
                        width={1200}
                        height={1200}
                        unoptimized
                        className="w-full h-full object-cover rounded-2xl pointer-events-none"
                      />
                    ) : (
                      <div
                        aria-label={`Initials for trader ${trader.name}`}
                        role="img"
                        className="w-full h-full flex items-center justify-center bg-[#D3D8E0] text-4xl lg:text-5xl font-extrabold rounded-2xl text-[#053F6B] tracking-tight pointer-events-none"
                      >
                        {trader.initials}
                      </div>
                    )}


                    {/* ------------------Bottom Gradient & Name----------------- */}

                    <div className="w-full absolute bottom-0 left-0 rounded-b-2xl py-5 px-3 bg-gradient-to-t from-[#0A4B75] via-[#0A4B75D0] to-transparent z-30 text-white text-center pointer-events-none">
                      <p className="text-sm md:text-base font-semibold tracking-wide capitalize drop-shadow">
                        {trader.name}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>


        {/* ------------------Glassmorphism Controls------------------------ */}

        <div className="flex justify-center items-center gap-4 mt-6 z-40 relative">
          <button
            onClick={handlePrev}
            aria-label="Previous Trader"
            className="w-10 h-10 bg-white/80 backdrop-blur-md shadow-md rounded-full flex items-center justify-center hover:bg-white hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border border-white/60 focus:outline-none focus:ring-2 focus:ring-[#1F5CAC]"
            suppressHydrationWarning
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 256 256"
              className="text-xl text-[#003F6B]"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            aria-label="Next Trader"
            className="w-10 h-10 bg-white/80 backdrop-blur-md shadow-md rounded-full flex items-center justify-center hover:bg-white hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border border-white/60 focus:outline-none focus:ring-2 focus:ring-[#1F5CAC]"
            suppressHydrationWarning
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 256 256"
              className="text-xl text-[#003F6B]"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
            </svg>
          </button>
        </div>


        {/* -----------------CTA Button---------------- */}

        <div className="flex justify-center mt-6">
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-2.5 bg-[#1F5CAC] hover:bg-[#184888] text-white shadow-md font-medium text-[14px] cursor-pointer rounded-full inline-block transition-colors duration-200"
            href="/trader-list"
          >
            View All Traders
          </a>
        </div>
      </div>
    </section>
  );
}
