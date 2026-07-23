"use client";
import { motion } from "framer-motion";

const projects = [
  { status: "Active", category: "Engineered Stone Installation", title: "White Quartz with Grey Veining – Garden Room Worktop", location: "East Sussex, England", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500" },
  { status: "Active", category: "Engineered Stone Installation", title: "Forest Magnolia Quartz Island & Bar Top", location: "Greater London, England", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500" },
  { status: "Active", category: "Natural Stone Installation", title: "Macaubas White Quartzite Offcut – Worktop & Upstand", location: "Greater London, England", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500" },
  { status: "Active", category: "Natural Stone Installation", title: "Black Patagonia", location: "Greater London, England", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=500" },
];

export default function Projects() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="text-blue-600 font-semibold uppercase mb-2">Real Work, Real Results</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Explore Real UK Projects</h2>
        <p className="text-gray-500 mb-10">From loft conversions in Leeds to boiler installs in Bristol.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-xl overflow-hidden shadow-md border border-gray-100 cursor-pointer"
            >
              <div className="relative">
                <img src={p.img} alt={p.title} className="w-full h-40 object-cover" />
                <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                  {p.status}
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs text-blue-600 font-medium mb-1">{p.category}</p>
                <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{p.title}</h3>
                <p className="text-sm text-gray-400">{p.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}