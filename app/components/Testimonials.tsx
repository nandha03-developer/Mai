"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";


                    // Testimonials Data 

const TESTIMONIALS_DATA = [
  {
    name: "Athikur Rahman",
    location: "Birmingham",
    quote:
      "Excellent service from start to finish. The quartz worktop quality is outstanding and the fitting was done perfectly. Very clean and professional work. Highly recommended!",
    borderColor: "hover:border-blue-600",
    quoteColor: "group-hover:text-blue-600",
    rotateClass: "hover:rotate-4",
    side: "left" as const,
    delay: 0.1,
  },
  {
    name: "B.S. Uberai",
    location: "London",
    quote:
      "Brilliant Stone, polished to perfection. While we had some challenges with the delivery of the stone & cuts, the aftersales service was also fantastic thanks to Mr. Kumar!",
    borderColor: "hover:border-yellow-500",
    quoteColor: "group-hover:text-yellow-500",
    rotateClass: "hover:-rotate-4",
    side: "right" as const,
    delay: 0.25,
  },
  {
    name: "James",
    location: "Leeds",
    quote:
      "Great service from start to finish. Very responsive and helpful. They have a huge range of product and are very good at understanding what you are looking for and helping you find it.",
    borderColor: "hover:border-rose-500",
    quoteColor: "group-hover:text-rose-500",
    rotateClass: "hover:rotate-4",
    side: "left" as const,
    delay: 0.2,
  },
  {
    name: "Ricardo Angelo Marcella",
    location: "Manchester",
    quote:
      "Excellent service from start to finish. Quick turnaround and my quartz worktops are now fitted and look incredible.",
    borderColor: "hover:border-cyan-400",
    quoteColor: "group-hover:text-cyan-400",
    rotateClass: "hover:-rotate-4",
    side: "right" as const,
    delay: 0.35,
  },
];

export default function Testimonials() {
  const [mobileIndex, setMobileIndex] = useState(0);

  return (
    <section className="relative w-full bg-white font-[var(--font-montserrat)]">
      <section
        className="w-full relative py-12 overflow-hidden border-t border-gray-800"
        style={{
          backgroundImage: `url("https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775571841973-Rectangle_34624722.png")`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/10 lg:bg-gradient-to-r lg:from-black/10 lg:via-black/10 lg:to-black/10" />

        <div className="relative z-10 mx-auto px-4 sm:px-10 xl:px-[117px] max-w-[1400px]">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-20 items-start">


        {/* ---------------------Left Header Info Column------------------- */}

            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:w-4/12 flex flex-col items-start text-white flex-shrink-0"
            >
              <span
                className="text-sm uppercase mb-4 block font-semibold tracking-wide"
                style={{ color: "rgb(191, 238, 255)" }}
              >
                What People Say
              </span>
              <h2 className="text-2xl md:text-4xl font-bold mb-3 leading-tight">
                The Proof Is In The Pudding
              </h2>
              <span className="text-gray-300 mb-6 md:mb-10 max-w-lg text-sm md:text-base leading-relaxed block">
                Tradespeople are winning, homeowners are relieved. Don&apos;t take our word for it, here&apos;s what real MAI users across the UK have to say.
              </span>
            </motion.div>


           {/* ----------------Right Review Cards Grid---------------- */}

            <div className="w-full lg:w-8/12">
              <div className="flex sm:grid sm:grid-cols-2 gap-6 overflow-x-auto overflow-y-hidden sm:overflow-visible pb-4 pt-4 px-4 -mx-4 sm:pb-0 sm:pt-0 sm:px-0 sm:mx-0 snap-x snap-mandatory sm:snap-none hide-scrollbar">
                {TESTIMONIALS_DATA.map((item) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: item.side === "left" ? -75 : 75 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: item.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className={`w-[85vw] sm:w-auto shrink-0 snap-center group bg-white rounded-[24px] p-5 flex flex-col shadow-2xl transition-all duration-300 border-b-4 border-transparent ${item.borderColor} ${item.rotateClass}`}
                  >
                    <div className="flex-grow">
                      <span
                        className={`text-6xl text-gray-800 font-serif leading-none h-6 block transition-colors duration-700 ${item.quoteColor}`}
                      >
                        “
                      </span>
                      <span className="text-gray-700 text-sm md:text-base mb-6 block mt-3 leading-relaxed">
                        {item.quote}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <div>
                        <h4 className="font-bold text-gray-900 text-[13px] md:text-[15px]">
                          {item.name}
                        </h4>
                        <span className="text-gray-500 text-xs md:text-sm">
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>


              {/* ------------Mobile Indicator Dots-------------- */}
            
              <div className="flex sm:hidden justify-center items-center gap-2 mt-5">
                {TESTIMONIALS_DATA.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setMobileIndex(i)}
                    aria-label={`Go to item ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      mobileIndex === i
                        ? "w-6 bg-[#1F5CAC]"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                    suppressHydrationWarning
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}