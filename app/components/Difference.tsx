"use client";
import React from "react";
import { motion } from "framer-motion";


          //------------Difference Data---------------
          
const DIFFERENCE_FEATURES = [
  {
    num: "01",
    numBg: "bg-[#E8F3FF]",
    numColor: "text-[#E8F3FF]",
    title: "AI-Matched Traders",
    desc: "Stop sifting through hundreds of irrelevant trader profiles. MAI's intelligent matching engine notifies your project with every qualified tradespeople whose skills, availability, location and work style align precisely with your project.",
    side: "left" as const,
    delay: 0.1,
  },
  {
    num: "02",
    numBg: "bg-[#E8F9EE]",
    numColor: "text-[#E8F9EE]",
    title: "End-to-End Project Transparency",
    desc: "From milestones to payments, every stage of your project lives in one place. MAI's real-time dashboard gives you complete visibility over progress, budgets, and deliverables, eliminating the back-and-forth that slows projects down.",
    side: "right" as const,
    delay: 0.25,
  },
  {
    num: "03",
    numBg: "bg-[#FFF0F0]",
    numColor: "text-[#FFF0F0]",
    title: "Milestone-Secured Payments",
    desc: "Your investment is protected at every step. MAI's secured payment system releases funds only when agreed milestones are met and approved, giving both project owners and professionals the security to focus on doing great work.",
    side: "left" as const,
    delay: 0.1,
  },
  {
    num: "04",
    numBg: "bg-[#F3EBFF]",
    numColor: "text-[#F3EBFF]",
    title: "A Verified Community You Can Trust",
    desc: "Every professional on MAI is rigorously reviewed, verified, and rated by the community. You're not hiring blindly, you're choosing from a trusted network of proven experts backed by real project history, reviews, and credentials.",
    side: "right" as const,
    delay: 0.25,
  },
];

export default function Difference() {
  return (
    <section className="relative px-6 sm:px-10 xl:px-24 w-full bg-white font-[var(--font-montserrat)]">
      <div className="w-full flex flex-col items-center py-12 overflow-hidden max-w-[1400px] mx-auto">
        
        
        {/* -----------------------Header Section---------------------- */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[#222222] w-full flex justify-center items-center"
        >
          <div className="text-center mb-4 px-4">
            <p className="text-xs md:text-sm font-semibold text-[#1F5CAC] uppercase tracking-wide mb-3">
              OUR DIFFERENCE
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3">
              Where Traders &amp; Homeowners Both Win
            </h2>
            <p className="text-sm md:text-md text-gray-500 max-w-2xl mx-auto leading-relaxed">
              From first brief to final delivery. MAI gives you the tools, talent, and transparency to build with confidence.
            </p>
          </div>
        </motion.div>


        {/* -------------2x2 Difference Features Grid with Side Animations-------------- */}

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {DIFFERENCE_FEATURES.map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: item.side === "left" ? -90 : 90 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: item.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`flex flex-col relative p-6 ${
                  i === 0
                    ? "border-b border-gray-200 md:border-r md:pl-0"
                    : i === 1
                    ? "border-b border-gray-200 md:pr-0"
                    : i === 2
                    ? "border-b border-gray-200 md:border-b-0 md:border-r md:pl-0 md:pb-0"
                    : "md:pr-0 md:pb-0"
                }`}
              >
                <div className="relative mb-3 mt-3 md:mt-0 md:mb-5">
                  <span className={`absolute -left-3 md:left-8 -top-8 md:top-2 text-[100px] font-base ${item.numColor} opacity-90 z-0 select-none leading-none tracking-tighter`}>
                    {item.num}
                  </span>
                  <h3 className="text-[1.1rem] md:text-2xl font-bold text-gray-800 relative z-10 pt-6 md:pt-14">
                    {item.title}
                  </h3>
                </div>
                <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed relative z-10">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
