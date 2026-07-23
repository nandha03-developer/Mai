"use client";
import { motion } from "framer-motion";

const services = [
  { name: "Tiles Supplier", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400" },
  { name: "Sinks", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400" },
  { name: "Flooring", img: "https://images.unsplash.com/photo-1581430872221-d1cfed785922?w=400" },
  { name: "Kitchen Installation", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400" },
  { name: "Roofing", img: "https://images.unsplash.com/photo-1632759145355-8a99b1477327?w=400" },
  { name: "Driveways", img: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=400" },
];

export default function Services() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-blue-600 font-semibold uppercase mb-2"
        >
          Get Any Home Repair Done
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-10"
        >
          Looking For A Service?
        </motion.h2>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="min-w-[220px] rounded-xl overflow-hidden shadow-md cursor-pointer"
            >
              <img src={s.img} alt={s.name} className="w-full h-32 object-cover" />
              <p className="p-3 font-medium text-gray-800">{s.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}