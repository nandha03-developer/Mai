"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Offcuts() {
  const [projectTitle, setProjectTitle] = useState("");
  const [stoneType, setStoneType] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState(300);

  const minBudget = 300;
  const maxBudget = 25000;
  const percentage = ((budget - minBudget) / (maxBudget - minBudget)) * 100;

  const isFormValid =
    projectTitle.trim() !== "" &&
    stoneType.trim() !== "" &&
    description.trim() !== "";

  return (
    <section className="relative px-3 sm:px-10 xl:px-24 w-full bg-white font-[var(--font-montserrat)]">
      <section className="w-full py-12 bg-white overflow-hidden max-w-[1400px] mx-auto">
        <div className="mx-auto w-full flex flex-col lg:flex-row gap-12 xl:gap-24 items-center lg:items-start px-0">
         
         
          {/* -------------Left Description & Steps Column------------- */}

          <motion.div
            initial={{ opacity: 0, x: -90 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-full lg:w-5/12 flex flex-col pt-4"
          >
            <p className="text-xs md:text-sm font-semibold text-[#1F5CAC] uppercase tracking-wide mb-3">
              Stone Offcuts Marketplace
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3">
              Submit Your Project. Let MAI Find Your Perfect Stone.
            </h2>
            <p className="text-sm md:text-md text-[#667588] max-w-6xl mx-auto leading-relaxed">
              Discover discounted stone offcuts on MAI, connecting you with verified UK sellers for secure, budget-friendly options.
            </p>

            <div className="flex flex-col space-y-8 mt-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-start gap-5"
              >
                <div className="w-[42px] h-[42px] rounded-xl bg-[#1A4CFF]/20 font-bold flex items-center justify-center shrink-0 text-sm text-[#1A4CFF]">
                  1
                </div>
                <div className="mt-0.5">
                  <h4 className="text-[17px] font-bold text-gray-600 mb-1">
                    Post Your Project
                  </h4>
                  <p className="text-gray-500 text-[14px]">
                    Describe what you need, add dimensions, set your budget.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex items-start gap-5"
              >
                <div className="w-[42px] h-[42px] rounded-xl bg-[#FF4D6D]/20 font-bold flex items-center justify-center shrink-0 text-sm text-[#FF4D6D]">
                  2
                </div>
                <div className="mt-0.5">
                  <h4 className="text-[17px] font-bold text-gray-600 mb-1">
                    Get Matched Instantly
                  </h4>
                  <p className="text-gray-500 text-[14px]">
                    MAI finds sellers with matching offcuts in the UK.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-start gap-5"
              >
                <div className="w-[42px] h-[42px] rounded-xl bg-[#FF9500]/20 font-bold flex items-center justify-center shrink-0 text-sm text-[#FF9500]">
                  3
                </div>
                <div className="mt-0.5">
                  <h4 className="text-[17px] font-bold text-gray-600 mb-1">
                    Buy Safely &amp; Save
                  </h4>
                  <p className="text-gray-500 text-[14px]">
                    Secure payment, verified sellers, up to 70% cheaper.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>


          {/* -------------Right Interactive Form Box Column------------- */}

          <motion.div
            initial={{ opacity: 0, x: 90 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-full lg:w-7/12"
          >
            <div className="bg-[#F8F8F6] border border-[#E5E7EB] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-6 md:p-10 lg:p-12">
              <h3 className="text-2xl md:text-4xl font-bold text-[#333333] mb-3">
                Find Your Perfect Stone Offcut
              </h3>
              <p className="text-gray-500 text-[15px] mb-8">
                Set your offcut budget and MAI does the rest
              </p>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-[#003F6B]/70 uppercase tracking-widest mb-2 ml-1">
                      Project Title
                    </label>
                    <input
                      placeholder="Enter project name"
                      className="px-5 py-2.5 rounded-full border border-gray-200 outline-none focus:border-[#1F5CAC] transition-colors w-full text-[14px] placeholder:text-gray-400 bg-white"
                      type="text"
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      suppressHydrationWarning
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-[#003F6B]/70 uppercase tracking-widest mb-2 ml-1">
                      Stone Type
                    </label>
                    <input
                      placeholder="Select stone type"
                      className="px-5 py-2.5 rounded-full border border-gray-200 outline-none focus:border-[#1F5CAC] transition-colors w-full text-[14px] placeholder:text-gray-400 bg-white"
                      type="text"
                      value={stoneType}
                      onChange={(e) => setStoneType(e.target.value)}
                      suppressHydrationWarning
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-[#003F6B]/70 uppercase tracking-widest mb-2 ml-1">
                    Project Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Enter description"
                    className="px-5 py-2.5 rounded-2xl border border-gray-200 outline-none focus:border-[#1F5CAC] transition-colors w-full text-[14px] resize-none placeholder:text-gray-400 bg-white"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    suppressHydrationWarning
                  />
                </div>

                <div>
                  <label className="text-[17px] font-bold text-gray-900 mb-6 block">
                    Budget Range
                  </label>
                  <div className="flex justify-between items-center text-xs font-semibold text-gray-400 mb-3 px-1">
                    <span>£300 (minimum)</span>
                    <span>£25,000 (maximum)</span>
                  </div>

                  {/* ---------------Interactive Range Slider------------------- */}

                  <div className="relative w-full h-[8px] bg-gray-200 rounded-full mb-8">
                    <div
                      className="absolute top-0 left-0 h-full rounded-full transition-colors duration-200"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: "rgb(8, 54, 145)",
                      }}
                    />
                    <input
                      min="300"
                      max="25000"
                      step="1"
                      className="absolute -top-3 left-0 w-full h-8 opacity-0 cursor-pointer appearance-none z-20 touch-none md:touch-auto"
                      type="range"
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      suppressHydrationWarning
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-[18px] h-[18px] border border-white rounded-full shadow-md z-10 transition-all duration-200 pointer-events-none flex items-center justify-center transform scale-110"
                      style={{
                        left: `calc(${percentage}% - 9px)`,
                        backgroundColor: "rgb(8, 54, 145)",
                      }}
                    />
                  </div>


                  {/* --------------Budget Value Indicator---------------- */}

                  <div className="flex items-center justify-center gap-0">
                    <span
                      className="text-4xl font-extrabold transition-colors duration-200"
                      style={{ color: "rgb(8, 54, 145)" }}
                    >
                      £
                    </span>
                    <input
                      inputMode="numeric"
                      className="text-4xl font-extrabold text-center bg-transparent outline-none border-b-2 transition-colors duration-200 w-36"
                      type="text"
                      value={budget}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        setBudget(val);
                      }}
                      style={{
                        color: "rgb(8, 54, 145)",
                        borderColor: "rgb(8, 54, 145)",
                      }}
                      suppressHydrationWarning
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`w-full py-2.5 rounded-full text-[15px] shadow-md transition-all duration-200 ${
                    isFormValid
                      ? "bg-[#1F5CAC] text-white hover:bg-[#184888] cursor-pointer"
                      : "bg-gray-200 text-gray-500 cursor-not-allowed"
                  }`}
                  suppressHydrationWarning
                >
                  Post Your Stones Project Now
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </section>
  );
}
