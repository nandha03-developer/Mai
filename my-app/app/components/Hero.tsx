"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative bg-gray-900 text-white py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Find Local Trusted Tradespeople in Minutes
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-300 mb-10"
        >
          Get any home repair done
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col md:flex-row justify-center gap-8 mt-10"
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-400">200K+</p>
            <p className="text-gray-400">Trusted Traders</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-400">Transparent</p>
            <p className="text-gray-400">Bidding System</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-400">11K</p>
            <p className="text-gray-400">Monthly Active Users</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}