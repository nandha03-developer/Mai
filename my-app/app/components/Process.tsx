"use client";
import { motion } from "framer-motion";

const steps = [
  { num: 1, title: "Post Your Project", desc: "Share your project details, add photos, budget, location, and timeline." },
  { num: 2, title: "Receive Local Proposals", desc: "Verified local traders will review it and send competitive proposals." },
  { num: 3, title: "Compare & Check Credentials", desc: "Compare pricing, review trader profiles, ratings, and past work." },
  { num: 4, title: "Finalise & Start the Work", desc: "Select the trader that fits your project best and get started." },
];

export default function Process() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-blue-600 font-semibold uppercase mb-2">Simple Process</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">How To Find Verified Traders</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white p-6 rounded-xl shadow-md"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                {s.num}
              </div>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}