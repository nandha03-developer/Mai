"use client";
import { motion } from "framer-motion";

const testimonials = [
  { text: "Excellent service from start to finish. The quartz worktop quality is outstanding and the fitting was done perfectly. Very clean and professional work.", name: "Athikur Rahman", location: "Birmingham" },
  { text: "Brilliant Stone, polished to perfection. While we had some challenges with delivery, the aftersales service was fantastic.", name: "B.S. Uberai", location: "London" },
  { text: "Great service from start to finish. Very responsive and helpful with a huge range of products.", name: "James", location: "Leeds" },
  { text: "Excellent service from start to finish. Quick turnaround and my quartz worktops look incredible.", name: "Ricardo Angelo Marcella", location: "Manchester" },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <p className="text-blue-600 font-semibold uppercase mb-2">What People Say</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">The Proof Is In The Pudding</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md"
            >
<p className="text-gray-600 text-sm mb-6 leading-relaxed">&ldquo;{t.text}&rdquo;</p>              <p className="font-semibold text-gray-800">{t.name}</p>
              <p className="text-gray-400 text-sm">{t.location}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}