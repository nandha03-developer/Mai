"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const TYPING_PHRASES = [
  "Worktop Fitters",
  "Stone Repairs",
  "Worktop Fabricator",
  "Local Wall Tilers",
  "Stone Offcuts",
  "Trusted Stonemason",
  "Kitchen Installers",
  "Bathroom Designers",
  "Firehearth Fitters",
  "Remnant Slabs",
  "Wall Claddings",
  "Bathroom Tiling",
  "Wall Insulations",
  "Interior Decorators",
];

const CheckIcon = () => (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 512 512"
    className="text-gray-300"
    height="1em"
    width="1em"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z" />
  </svg>
);

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullPhrase = TYPING_PHRASES[phraseIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = currentFullPhrase.substring(0, displayedText.length + 1);
        setDisplayedText(next);
        if (next.length === currentFullPhrase.length) {
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        const next = currentFullPhrase.substring(0, displayedText.length - 1);
        setDisplayedText(next);
        if (next.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, phraseIndex]);

  return (
    <section className="relative h-[85vh] w-full text-white font-[var(--font-montserrat)] overflow-hidden">


                            {/* --------------Hero Background Video----------------      */}

      <video
        src="https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1766055134591-MAI_Landing_Page_Video_(Hero_Section).mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

                                {/* --------------Overlay-1---------------- */}

      <div className="absolute inset-0 bg-[#003F6B4D]" />


                                {/* --------------Overlay-2---------------- */}

      <div className="absolute inset-0 bg-[#00000026]" />
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-3 z-10 px-4 mt-[-6%]"
      >


                            {/* --------------Hero Heading Block---------------- */}

        <div className="w-full">
          <h1 className="font-bold text-white flex flex-col md:flex-row items-center justify-center gap-x-3 gap-y-2 leading-tight text-center">
            <span className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
              We Find You The
            </span>
            <span className="sr-only">
              Worktop Fitters, Stone Repairs, Worktop Fabricator, Local Wall Tilers,
              Stone Offcuts, Trusted Stonemason, Kitchen Installers, Bathroom Designers,
              Firehearth Fitters, Remnant Slabs, Wall Claddings, Bathroom Tiling,
              Wall Insulations, Interior Decorators
            </span>
            <span className="inline-block text-left min-w-[280px] sm:min-w-[340px] md:min-w-[420px] lg:min-w-[500px]">
              <span className="animated-word text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-[#ffb800] font-bold">
                <span className="word">
                  {displayedText}
                  <span
                    className="cursor"
                    style={{
                      display: "inline-block",
                      width: "3px",
                      backgroundColor: "#ffb800",
                      marginLeft: "4px",
                      animation: "blink 0.8s step-end 0s infinite normal none running",
                      verticalAlign: "baseline",
                      height: "0.85em",
                    }}
                  />
                </span>
              </span>
            </span>
          </h1>

          <span className="text-xs sm:text-sm md:text-lg font-light text-white text-center max-w-xl block mx-auto mt-2">
            Find Local Trusted Tradespeople in Minutes
          </span>
        </div>


                              {/* --------------Hero Search---------------- */}

        <div className="w-full flex flex-col items-center gap-4 pt-4">
          {/* Search Bar */}
          <div className="px-3 w-full max-w-xl md:max-w-[680px]">
            <div className="flex flex-col items-center gap-5 w-full">
              <div className="flex items-center w-full bg-white rounded-full shadow-lg overflow-hidden h-[50px]">
                <input
                  placeholder={displayedText ? `I Want ${displayedText}` : "I Want Bathroom Tiling"}
                  className="flex-1 h-full px-6 text-[15px] text-gray-700 bg-transparent outline-none placeholder-gray-400 font-medium"
                  type="text"
                  suppressHydrationWarning
                />
                <button suppressHydrationWarning className="flex items-center justify-center w-[40px] h-[40px] mr-[5px] rounded-full transition hover:scale-95">
                  <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="17" cy="17" r="16.5" fill="white" stroke="#EDEDED" />
                    <path
                      d="M16.5 23.9968C20.366 23.9968 23.5 20.8628 23.5 16.9968C23.5 13.1308 20.366 9.99683 16.5 9.99683C12.634 9.99683 9.5 13.1308 9.5 16.9968C9.5 20.8628 12.634 23.9968 16.5 23.9968Z"
                      stroke="#003F6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    />
                    <path
                      d="M16.5 12.9968C17.5609 12.9968 18.5783 13.4183 19.3284 14.1684C20.0786 14.9185 20.5 15.936 20.5 16.9968"
                      stroke="#003F6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    />
                    <path
                      d="M21.5 21.9968L24.5 24.9968"
                      stroke="#003F6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

                            {/* --------------Hero Feature Badges---------------- */}

          
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-3 sm:gap-4 md:gap-8 text-xs sm:text-sm md:text-base text-gray-200 max-w-4xl">
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>200K+ Trusted Traders</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>Transparent Bidding System</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>11K Monthly Active Users</span>
            </div>
          </div>
        </div>
      </motion.div>

                                {/* --------------Cursor Blink Keyframe---------------- */}

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}