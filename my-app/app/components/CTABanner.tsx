"use client";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section
      className="relative py-24 px-6 text-white text-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600')",
      }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-blue-300 font-semibold uppercase mb-4"
      >
Start Today — It&apos;s Free
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold mb-6"
      >
        Let&apos;s Build Our Nation Great.
      </motion.h2>
      <p className="max-w-xl mx-auto text-gray-200 mb-8">
        Connect with verified UK tradespeople or find your next project. MAI brings the right people together.
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <button className="px-6 py-3 bg-blue-600 rounded-full font-medium hover:bg-blue-700 transition">
          Post a Project
        </button>
        <button className="px-6 py-3 border border-white rounded-full font-medium hover:bg-white hover:text-gray-900 transition">
          Learn More
        </button>
      </div>
    </section>
  );
}