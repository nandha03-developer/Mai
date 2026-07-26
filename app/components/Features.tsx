"use client";

import { motion } from "framer-motion";

      //----------Feature Data------------------

const features = [
  { num: "01", title: "AI-Matched Traders", desc: "Stop sifting through hundreds of irrelevant profiles. MAI's intelligent matching engine finds tradespeople whose skills, availability, and location align with your project." },
  { num: "02", title: "End-to-End Project Transparency", desc: "From milestones to payments, every stage lives in one place. Real-time dashboard gives complete visibility over progress, budgets, and deliverables." },
  { num: "03", title: "Milestone-Secured Payments", desc: "Your investment is protected at every step. Secured payments release funds only when agreed milestones are met and approved." },
  { num: "04", title: "A Verified Community You Can Trust", desc: "Every professional is rigorously reviewed, verified, and rated. You're choosing from a trusted network of proven experts." },
];

export default function Features() {
  return (
    <section className="py-20 px-6 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <p className="text-blue-400 font-semibold uppercase mb-2">Our Difference</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 max-w-2xl">
          Where Traders & Homeowners Both Win
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border-l-2 border-blue-500 pl-6"
            >
              <p className="text-blue-400 font-bold text-xl mb-2">{f.num}</p>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}