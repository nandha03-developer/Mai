"use client";
import Image from "next/image";
import { motion } from "framer-motion";

// ---------------------Process Steps Data---------------------

const PROCESS_STEPS = [
  {
    step: 1,
    title: "Post Your Project",
    desc: "Start by sharing your project details, add photos, budget, location, and timeline. The more information you provide, the easier it is for the right traders to understand your needs and respond accurately.",
    img: "https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775640870197-Ellipse_17635.png",
  },
  {
    step: 2,
    title: "Receive Local Proposals",
    desc: "Once your project is live, verified local traders will review it and send you competitive proposals. You'll start receiving multiple options tailored to your requirements.",
    img: "https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775640902469-Ellipse_17636.png",
  },
  {
    step: 3,
    title: "Compare & Check Credentials",
    desc: "Go through each proposal, compare pricing, and review trader profiles. Check their certifications, ratings, past work, and experience to make a confident, informed choice.",
    img: "https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775640932045-Ellipse_17636_(1).png",
  },
  {
    step: 4,
    title: "Finalise & Start the Work",
    desc: "Select the trader that fits your project best, finalise the details, and get started. Plan the workflow clearly and move forward with confidence knowing you've chosen the right professional.",
    img: "https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775640984647-Ellipse_17636_(2).png",
  },
];

export default function Process() {
  return (
    <section className="relative px-3 sm:px-10 xl:px-24 w-full bg-white font-[var(--font-montserrat)]">
      <div className="w-full py-12 bg-transparent overflow-hidden max-w-[1400px] mx-auto">
        <div className="mx-auto w-full px-4 xl:px-8 text-center flex flex-col items-center">
         
         
          {/* ------------Header Section------------- */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full text-center"
          >
            <span className="text-xs md:text-sm font-semibold text-[#1F5CAC] uppercase tracking-wide mb-3 block">
              SIMPLE PROCESS
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3">
              How To Find Verified Traders
            </h2>
            <span className="text-sm md:text-md text-gray-500">
              Find trusted professionals in 4 simple steps
            </span>
          </motion.div>


          {/* --------------Process Timeline Grid------------ */}

          <div className="relative w-full mt-12">
          <div className="absolute inset-0 pointer-events-none">
            
            
              {/* -------------Single Horizontal Line Desktop------------- */}

              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ originX: 0, width: "75%" }}
                className="absolute top-12 left-[12.5%] h-[1px] bg-gradient-to-r from-[#0C7A56] to-[#CBECE2] hidden md:block z-0 opacity-80"
              />


              {/* ------------Single Vertical Line Mobile------------ */}

              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                whileInView={{ opacity: 1, scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ originY: 0, height: "85%" }}
                className="absolute top-12 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-[#0C7A56] to-[#CBECE2] md:hidden z-0 opacity-80"
              />
            </div>


            {/* --------------Steps Grid-------------- */}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4 relative z-10">
              {PROCESS_STEPS.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.2,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="flex flex-col items-center relative"
                >
                  <div className="relative w-24 h-24 rounded-full mx-auto mb-6 shrink-0 z-10 group mix-blend-normal">
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <Image
                        alt={item.title}
                        src={item.img}
                        width={2200}
                        height={2200}
                        unoptimized
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>


                    {/* ------------Badge step number-------------- */}

                    <div className="absolute top-0 -right-1 w-6 h-6 bg-[#0C7A56] text-white rounded-full flex items-center justify-center text-[12px] font-bold shadow-md">
                      {item.step}
                    </div>
                  </div>

                  <div className="px-3 bg-[#F2F6FB] md:bg-transparent py-3 md:py-0 rounded-xl md:rounded-none">
                    <h4 className="text-[17px] font-bold text-[#333333] mb-3 leading-snug">
                      {item.title}
                    </h4>
                    <span className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed max-w-[360px] mx-auto block">
                      {item.desc}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>


          {/* --------------CTA Button Section------------ */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 flex justify-center w-full"
          >
            <a
              target="_self"
              className="px-8 py-2.5 bg-[#1F5CAC] hover:bg-[#184888] text-white shadow-md font-medium text-[14px] cursor-pointer rounded-full transition-colors duration-200"
              href="/post-a-project"
            >
              Post Your Project Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}