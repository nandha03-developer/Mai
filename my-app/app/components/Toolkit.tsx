"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useAnimate } from "framer-motion";

const CURSOR_EASE = [0.25, 0.46, 0.45, 0.94] as const;

// Bar data for chart animation
const BAR_GROUPS = [
  [
    { color: "#003F6B", h: 21 },
    { color: "#1E8AC9", h: 61 },
    { color: "#6BB5DB", h: 28 },
    { color: "#0BA560", h: 9 },
  ],
  [
    { color: "#003F6B", h: 68 },
    { color: "#1E8AC9", h: 41 },
    { color: "#6BB5DB", h: 20 },
    { color: "#0BA560", h: 34 },
  ],
  [
    { color: "#003F6B", h: 22 },
    { color: "#1E8AC9", h: 36 },
    { color: "#6BB5DB", h: 23 },
    { color: "#0BA560", h: 40 },
  ],
  [
    { color: "#003F6B", h: 85 },
    { color: "#1E8AC9", h: 54 },
    { color: "#6BB5DB", h: 47 },
    { color: "#0BA560", h: 15 },
  ],
];

const BAR_GROUPS_HOVER = [
  [
    { color: "#003F6B", h: 60 },
    { color: "#1E8AC9", h: 30 },
    { color: "#6BB5DB", h: 75 },
    { color: "#0BA560", h: 45 },
  ],
  [
    { color: "#003F6B", h: 40 },
    { color: "#1E8AC9", h: 80 },
    { color: "#6BB5DB", h: 55 },
    { color: "#0BA560", h: 20 },
  ],
  [
    { color: "#003F6B", h: 70 },
    { color: "#1E8AC9", h: 25 },
    { color: "#6BB5DB", h: 65 },
    { color: "#0BA560", h: 85 },
  ],
  [
    { color: "#003F6B", h: 35 },
    { color: "#1E8AC9", h: 90 },
    { color: "#6BB5DB", h: 30 },
    { color: "#0BA560", h: 60 },
  ],
];

export default function Toolkit() {
  const [card1Hovered, setCard1Hovered] = useState(false);
  const [card2Hovered, setCard2Hovered] = useState(false);
  const [card3Hovered, setCard3Hovered] = useState(false);
  const [cursorScope, animateCursor] = useAnimate();
  const card3ContainerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  // Sequence: glide → press → release when card3 hovered
  useEffect(() => {
    if (card3Hovered) {
      let targetX = 232;
      let targetY = -20;

      if (buttonRef.current && card3ContainerRef.current) {
        const buttonRect = buttonRef.current.getBoundingClientRect();
        const parentRect = card3ContainerRef.current.getBoundingClientRect();

        // Exact horizontal and vertical center of the Write with MAI AI button
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;

        // Cursor initial pos: left 16px from container left, bottom 16px (top = parentRect.bottom - 16 - 32)
        const cursorInitialX = parentRect.left + 16;
        const cursorInitialY = parentRect.bottom - 16 - 32;

        targetX = buttonCenterX - cursorInitialX;
        targetY = buttonCenterY - cursorInitialY;
      }

      const run = async () => {
        await animateCursor(cursorScope.current, { x: targetX, y: targetY, scale: 1 }, { duration: 0.5, ease: CURSOR_EASE });
        await animateCursor(cursorScope.current, { x: targetX, y: targetY + 3, scale: 0.85 }, { duration: 0.09 });
        await animateCursor(cursorScope.current, { x: targetX, y: targetY, scale: 1 }, { duration: 0.12, ease: "easeOut" });
      };
      run();
    } else {
      animateCursor(cursorScope.current, { x: 0, y: 0, scale: 1 }, { duration: 0.4, ease: "easeOut" });
    }
  }, [animateCursor, card3Hovered, cursorScope]);

  const barGroups = card1Hovered ? BAR_GROUPS_HOVER : BAR_GROUPS;

  return (
    <section
      className="relative px-3 sm:px-10 xl:px-24 w-full font-[var(--font-montserrat)]"
      style={{
        backgroundImage:
          'url("https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775645420451-Frame_2147233451.png")',
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      <section className="w-full py-12">
        <div className="mx-auto">
          {/* Section Header (Animates heading and subcontent from the Left) */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16 px-4"
          >
            <span className="text-xs font-bold text-[#1F5CAC] uppercase tracking-wide mb-3 block">
              YOUR MAI TOOLKIT
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3">
              Unlock Powerful Tools After Sign Up
            </h2>
            <span className="text-base md:text-lg text-gray-500 max-w-3xl mx-auto block">
              Everything You Need to{" "}
              <Link href="/trader-list" className="text-[#1F5CAC]">
                Hire the Right Tradesperson
              </Link>
            </span>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-flow-col auto-cols-[100%] md:auto-cols-[55vw] lg:auto-cols-[420px] xl:auto-cols-[400px] 2xl:grid-flow-row 2xl:grid-cols-3 gap-5 md:gap-6 overflow-x-auto overflow-y-hidden 2xl:overflow-visible snap-x 2xl:snap-none snap-mandatory snap-always hide-scrollbar">

            {/* ── Card 1: Dashboard ── */}
            <div
              className="snap-center snap-always bg-white rounded-[2rem] p-6 lg:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col items-center cursor-pointer"
              onMouseEnter={() => setCard1Hovered(true)}
              onMouseLeave={() => setCard1Hovered(false)}
            >
              <h3 className="text-2xl font-bold text-center text-[#003F6B] mb-3">
                Dashboard
              </h3>
              <span className="text-[#003F6B]/70 text-center text-sm mb-8 min-h-[40px] block">
                Keep track of every job in one clean dashboard, from your first quote request to the final sign-off.
              </span>
              <div className="w-full max-w-[370px] flex flex-col items-center justify-center gap-2 border border-gray-200 rounded-2xl buttonCardShadow pb-2">
                <div className="w-full flex-1 mt-auto rounded-2xl bg-white border border-gray-100 shadow-[0_2px_25px_rgba(0,0,0,0.04)] p-4 flex flex-col pointer-events-none select-none relative h-56 xl:h-64">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-bold text-gray-500">Project Overview</span>
                    <div className="text-[9px] text-gray-500 font-medium px-2 py-1 bg-gray-50 rounded-full border border-gray-100 flex items-center gap-1">
                      This Year - 2026
                      <svg width="6" height="4" viewBox="0 0 6 4" fill="none">
                        <path d="M3 4L0 0H6L3 4Z" fill="#A0AEC0"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="flex justify-end gap-3 w-full flex-wrap">
                    {[["#003F6B", "Posted Project"], ["#1E8AC9", "Active Project"], ["#6BB5DB", "Pending Project"], ["#0BA560", "Completed Project"]].map(([c, label]) => (
                      <div key={label} className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: c }}></span>
                        <span className="text-[8px] font-medium text-gray-500">{label}</span>
                      </div>
                    ))}
                  </div>
                  {/* Animated Bar Chart */}
                  <div className="flex-1 flex items-end justify-center gap-3 md:gap-4 border-l border-b border-gray-100 relative mb-1 px-4">
                    <div className="absolute -left-2.5 top-0 text-[7px] text-gray-400 h-full flex flex-col justify-between pb-1 text-right">
                      {["50", "40", "30", "20", "10", "0"].map(n => <span key={n}>{n}</span>)}
                    </div>
                    {barGroups.map((group, gi) => (
                      <div key={gi} className="flex items-end gap-[2px] h-[100px] justify-around relative w-[36px] md:w-[56px] flex-shrink-0">
                        {group.map((bar, bi) => (
                          <motion.div
                            key={bi}
                            className="w-2.5 rounded-t-[3px]"
                            style={{ background: bar.color }}
                            animate={{ height: `${bar.h}%` }}
                            transition={{ duration: 0.5, delay: gi * 0.05 + bi * 0.03, ease: "easeOut" }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-evenly w-full text-[8px] text-gray-400 absolute bottom-1 left-0 right-0">
                    {["Jan", "Feb", "Mar", "Apr"].map(m => <span key={m}>{m}</span>)}
                  </div>
                </div>
                <div className="bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] rounded-lg p-2.5 w-full max-w-72 z-10 border border-gray-50">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[11px] font-bold text-gray-700">Ratings</span>
                    <span className="text-[8px] text-gray-400 bg-gray-50 px-1 py-0.5 rounded">All Time</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[#FDBA31] text-[10px]">⭐</span>
                    <span className="text-xs font-bold text-gray-800">4.3</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Card 2: Search With Postcode (Map zooms on hover) ── */}
            <Link
              className="snap-center snap-always bg-white rounded-[2rem] p-6 lg:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col"
              href="/projects?userId="
              onMouseEnter={() => setCard2Hovered(true)}
              onMouseLeave={() => setCard2Hovered(false)}
            >
              <h3 className="text-2xl font-bold text-center text-[#003F6B] mb-3">
                Search With Postcode
              </h3>
              <span className="text-[#003F6B]/70 text-center text-sm mb-8 min-h-[40px] block">
                Find tradespeople near you, just enter your county and browse verified, rated tradespeople in your area.
              </span>
              <div className="flex-1 mt-auto overflow-hidden flex select-none h-56">
                {/* User list — animation order: 3rd → 4th → 2nd → 1st */}
                <div className="hidden md:flex w-[45%] flex-col justify-center gap-2.5 p-3 z-10 bg-white relative overflow-hidden">
                  {[
                    ["Devon Lane", "1775566344052-User1.png"],
                    ["Eleanor Pena", "1775566369346-User2.png"],
                    ["Robert Fox", "1775566390752-User3.png"],
                    ["Wade Warren", "1775566409028-User4.png"],
                  ].map(([name, file], i) => {
                    // direction: 1st ↓, 2nd ↑, 3rd ↑, 4th ↓
                    const direction = i === 0 ? 1 : i === 1 ? -1 : i === 2 ? -1 : 1;
                    // animation trigger order: 3(i=2) first, 4(i=3) second, 2(i=1) third, 1(i=0) last
                    const delayOrder = [3, 2, 0, 1]; // index → delay priority
                    const delay = delayOrder[i] * 0.09;
                    return (
                      <motion.div
                        key={name}
                        className="flex items-center gap-2.5 w-full px-2 py-1.5 rounded-xl border border-gray-100 bg-white shadow-[0_1px_5px_rgba(0,0,0,0.02)]"
                        animate={card2Hovered
                          ? { y: direction * 11 }
                          : { y: 0 }
                        }
                        transition={{ duration: 0.45, delay, ease: "easeOut" }}
                      >
                        <Image alt={name} loading="lazy" className="h-full w-full object-cover" src={`https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/${file}`} width={40} height={40} />
                      </motion.div>
                    );
                  })}
                </div>
                {/* Map zoom */}
                <div className="relative w-[55%] flex-1 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-52 relative bg-[#EAF5F0] rounded-2xl overflow-hidden">
                    <motion.div className="absolute inset-0" animate={{ scale: card2Hovered ? 1.4 : 1 }} transition={{ duration: 0.7, ease: CURSOR_EASE }}><Image alt="Map" fill loading="lazy" className="object-cover" src="https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775828227781-image.png" /></motion.div>
                    <motion.div
                      className="absolute w-6 h-6 -translate-x-1/2 translate-y-1/2"
                      style={{ left: "60%", bottom: "40%" }}
                      animate={{ scale: card2Hovered ? 1.5 : 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <Image alt="Pin" loading="lazy" className="w-full h-full object-contain drop-shadow-md" src="https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775567468424-Frame_2147233423.png" width={24} height={24} />
                    </motion.div>
                  </div>
                </div>
              </div>
            </Link>

            {/* ── Card 3: Write With AI (Cursor glides to button, button presses) ── */}
            <Link
              className="snap-center snap-always bg-white rounded-[2rem] p-6 lg:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col"
              href="/projects?userId=null"
              onMouseEnter={() => setCard3Hovered(true)}
              onMouseLeave={() => setCard3Hovered(false)}
            >
              <h3 className="text-2xl font-bold text-center text-[#003F6B] mb-3">
                Write With AI
              </h3>
              <span className="text-[#003F6B]/70 text-center text-sm mb-8 min-h-[40px] block">
                Not sure how to describe your project? Our AI helps you write a clear, detailed brief in seconds. Just answer a few questions, we do the rest.
              </span>
              <div ref={card3ContainerRef} className="flex-1 mt-auto rounded-2xl p-5 flex flex-col justify-center pointer-events-none select-none relative overflow-hidden h-10 xl:h-10">
                <div className="w-full bg-[#FAFCFF] border border-gray-200 rounded-xl py-3 px-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-4 text-[11px] text-gray-600 font-medium tracking-wide">
                  Modern Kitchen Renovation
                </div>
                <div className="w-full h-[100px] bg-[#FAFCFF] border border-gray-200 rounded-xl py-3 px-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] text-[10px] sm:text-[11px] text-gray-500 leading-relaxed overflow-hidden">
                  This project involves renovating an existing kitchen to enhance functionality, layout efficiency, and overall aesthetics. The space measures roughly 12x15 feet...
                </div>
                <div className="flex justify-end items-center mt-2">
                  {/* Write button: click snap animation after cursor arrives */}
                  <motion.div
                    ref={buttonRef}
                    className="bg-[#EBF7FF] border border-[#CAE6FA] text-[#0077C8] px-4 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1.5 shadow-[0_4px_15px_rgba(0,119,200,0.12)]"
                    animate={card3Hovered
                      ? {
                        scale: [1, 1, 0.88, 1.04, 1],
                        boxShadow: [
                          "0 4px 15px rgba(0,119,200,0.12)",
                          "0 4px 15px rgba(0,119,200,0.12)",
                          "0 1px 4px rgba(0,119,200,0.4)",
                          "0 6px 20px rgba(0,119,200,0.25)",
                          "0 4px 15px rgba(0,119,200,0.12)",
                        ],
                      }
                      : { scale: 1 }
                    }
                    transition={card3Hovered
                      ? { duration: 0.55, times: [0, 0.55, 0.7, 0.88, 1], ease: "easeInOut" }
                      : { duration: 0.3 }
                    }
                  >
                    <span className="text-[#0077C8] text-[13px] animate-pulse">
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.0007 1.20825 18.3195 3.68108 20.7923 4.99992 18.3195 6.31876 17.0007 8.79159 15.6818 6.31876 13.209 4.99992 15.6818 3.68108 17.0007 1.20825ZM8.00065 4.33325 10.6673 9.33325 15.6673 11.9999 10.6673 14.6666 8.00065 19.6666 5.33398 14.6666.333984 11.9999 5.33398 9.33325 8.00065 4.33325ZM19.6673 16.3333 18.0007 13.2083 16.334 16.3333 13.209 17.9999 16.334 19.6666 18.0007 22.7916 19.6673 19.6666 22.7923 17.9999 19.6673 16.3333Z"></path>
                      </svg>
                    </span>
                    Write with MAI AI
                  </motion.div>
                </div>

                {/* Cursor: controlled imperatively via useAnimate */}
                <div
                  ref={cursorScope}
                  className="absolute w-8 h-8 z-20 pointer-events-none"
                  style={{ left: 16, bottom: 16 }}
                >
                  <Image alt="cursor" loading="lazy" className="w-full h-full object-contain drop-shadow-md" src="https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775715990989-image_2808_(1).png" width={32} height={32} />
                </div>
              </div>
            </Link>

          </div>

          {/* Mobile Dots pagination */}
          <div className="flex md:hidden justify-center items-center gap-2 mt-5">
            <button aria-label="Go to item 1" className="h-2 rounded-full transition-all duration-300 w-6 bg-[#1F5CAC]" suppressHydrationWarning></button>
            <button aria-label="Go to item 2" className="h-2 rounded-full transition-all duration-300 w-2 bg-gray-300 hover:bg-gray-400" suppressHydrationWarning></button>
            <button aria-label="Go to item 3" className="h-2 rounded-full transition-all duration-300 w-2 bg-gray-300 hover:bg-gray-400" suppressHydrationWarning></button>
          </div>
        </div>
      </section>
    </section>
  );
}
