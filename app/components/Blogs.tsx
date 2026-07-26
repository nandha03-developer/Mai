"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";


          //----------------------------Blogs Data------------------- 

const BLOGS_DATA = [
  {
    col: 1,
    heightClass: "h-54 md:h-[216px]",
    href: "/blogs/window-sill-replacement",
    title: "Window Sill Replacement: Costs, Mistakes & Best Options in the UK",
    img: "https://dropinblog.net/34255440/files/featured/window-sill-replacement.jpg",
  },
  {
    col: 1,
    heightClass: "h-68 md:h-[272px]",
    href: "/blogs/stone-sill-care",
    title: "Stone Sill Care to Keep Window Sills Strong and Stylish",
    img: "https://dropinblog.net/34255440/files/featured/stone-sill-care.jpg",
  },
  {
    col: 2,
    heightClass: "h-68 md:h-[272px]",
    href: "/blogs/window-sill-installation-errors",
    title: "How to Detect and Fix Window Sill Installation Errors?",
    img: "https://dropinblog.net/34255440/files/featured/window-sill-installation-errors.jpg",
  },
  {
    col: 2,
    heightClass: "h-54 md:h-[216px]",
    href: "/blogs/window-sill-decor",
    title: "Simple & Best Window Sill Decor Ideas for You",
    img: "https://dropinblog.net/34255440/files/featured/window-sill-decor.jpg",
  },
  {
    col: 3,
    heightClass: "h-54 md:h-[216px]",
    href: "/blogs/how-to-become-a-plumber",
    title: "How to Become a Plumber in the UK? Latest Guide",
    img: "https://dropinblog.net/34255440/files/featured/how-to-become-a-plumber.jpg",
  },
  {
    col: 3,
    heightClass: "h-68 md:h-[272px]",
    href: "/blogs/dishwasher-installation-cost",
    title: "Why Do Some Pay a Lower Dishwasher Installation Cost Than Others?",
    img: "https://dropinblog.net/34255440/files/featured/dishwasher-installation-cost.jpg",
  },
];

export default function Blogs() {
  const [mobileIndex, setMobileIndex] = useState(0);

  return (
    <section className="relative px-3 sm:px-10 xl:px-24 w-full bg-[#F2F6FB] font-[var(--font-montserrat)] py-12">
      <div className="flex flex-col items-center h-full max-w-[1400px] mx-auto overflow-hidden">
        
        
        {/* ------------------------Header Section---------------------- */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[#222222] w-full space-y-5 flex justify-center items-center"
        >
          <div className="text-center mb-10 px-4">
            <p className="text-xs md:text-sm font-semibold text-[#1F5CAC] uppercase tracking-wide mb-2">
              KNOWLEDGE HUB
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3">
              Latest Blog
            </h2>
            <p className="text-sm md:text-md text-gray-500 max-w-5xl mx-auto">
              Our articles cover a range of topics to help you stay informed and make better decisions. Dive into expert advice and stay ahead in the industry with our engaging and informative content.
            </p>
          </div>
        </motion.div>


        {/* ------------------Blog Grid Content-------------------- */}

        <div className="w-full h-full relative">
          {/* Desktop 3-Column Staggered Masonry Grid */}
          <div className="hidden md:flex w-full h-full space-x-5 px-4 md:px-0">
            {/* Column 1 (Animates from Left) */}
            <div className="flex flex-col w-1/3 space-y-5 h-full">
              {BLOGS_DATA.filter((b) => b.col === 1).map((blog, idx) => (
                <motion.div
                  key={blog.href}
                  initial={{ opacity: 0, x: -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: idx * 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`group cursor-pointer relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl ${blog.heightClass}`}
                >
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full"
                    href={blog.href}
                  >
                    <Image
                      alt={`blog: ${blog.title}`}
                      src={blog.img}
                      width={1000}
                      height={1000}
                      unoptimized
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#003F6B] to-[#007BD100] md:transform md:translate-y-full md:transition-transform md:duration-700 ease-in-out group-hover:translate-y-0">
                      <h3 className="text-white font-semibold capitalize text-lg line-clamp-1">
                        {blog.title}
                      </h3>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>


        {/* -----------------Column 2------------------ */}

            <div className="flex flex-col w-1/3 space-y-5 h-full">
              {BLOGS_DATA.filter((b) => b.col === 2).map((blog, idx) => (
                <motion.div
                  key={blog.href}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: idx * 0.2 + 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`group cursor-pointer relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl ${blog.heightClass}`}
                >
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full"
                    href={blog.href}
                  >
                    <Image
                      alt={`blog: ${blog.title}`}
                      src={blog.img}
                      width={1000}
                      height={1000}
                      unoptimized
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#003F6B] to-[#007BD100] md:transform md:translate-y-full md:transition-transform md:duration-700 ease-in-out group-hover:translate-y-0">
                      <h3 className="text-white font-semibold capitalize text-lg line-clamp-1">
                        {blog.title}
                      </h3>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>


           {/* --------------------Column 3------------------------ */}

            <div className="flex flex-col w-1/3 space-y-5 h-full">
              {BLOGS_DATA.filter((b) => b.col === 3).map((blog, idx) => (
                <motion.div
                  key={blog.href}
                  initial={{ opacity: 0, x: 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: idx * 0.2 + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`group cursor-pointer relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl ${blog.heightClass}`}
                >
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full"
                    href={blog.href}
                  >
                    <Image
                      alt={`blog: ${blog.title}`}
                      src={blog.img}
                      width={1000}
                      height={1000}
                      unoptimized
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#003F6B] to-[#007BD100] md:transform md:translate-y-full md:transition-transform md:duration-700 ease-in-out group-hover:translate-y-0">
                      <h3 className="text-white font-semibold capitalize text-lg line-clamp-1">
                        {blog.title}
                      </h3>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>


          {/* ---------------Mobile Horizontal Snap Slider----------------- */}

          <div className="flex md:hidden w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory snap-always py-4 px-0 hide-scrollbar gap-5">
            {BLOGS_DATA.map((blog, idx) => (
              <motion.div
                key={blog.href}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="w-full shrink-0 snap-center snap-always group cursor-pointer relative rounded-xl overflow-hidden shadow-lg h-[350px]"
              >
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                  href={blog.href}
                >
                  <Image
                    alt={`blog: ${blog.title}`}
                    src={blog.img}
                    width={1000}
                    height={1000}
                    unoptimized
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#003F6B] to-[#007BD100]">
                    <h3 className="text-white font-semibold capitalize text-lg line-clamp-2 shadow-sm drop-shadow-md">
                      {blog.title}
                    </h3>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>


          {/* -------------Mobile Dots Indicator----------------- */}

          <div className="flex md:hidden justify-center items-center gap-2 mt-5">
            {BLOGS_DATA.map((_, i) => (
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


        {/* --------------------View All Blogs CTA------------------- */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex justify-center"
        >
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="text-white bg-[#1F5CAC] hover:bg-[#184888] shadow-md font-medium px-6 py-2.5 text-[14px] rounded-full transition-colors duration-200"
            href="/blogs"
          >
            View All Blogs
          </a>
        </motion.div>
      </div>
    </section>
  );
}
