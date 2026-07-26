"use client";
import Image from "next/image";

export default function ReadyToGetStarted() {
  return (
    <section className="w-full py-12 px-3 sm:px-10 xl:px-24 bg-white font-[var(--font-montserrat)] overflow-hidden">
      <div className="max-w-[1400px] mx-auto w-full h-64 md:h-80 md:rounded-4xl rounded-3xl overflow-hidden relative shadow-lg">
       
       
        {/* ----------------Text Content Overlay-------------------- */}

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-5 text-center w-full md:max-w-2xl px-4 z-10">
          <h3 className="text-white text-2xl md:text-4xl font-bold">
            Ready To Get Started?
          </h3>
          <span className="text-white text-sm md:text-base leading-relaxed">
            Have 10 minutes? Check out our case studies. We&apos;ve been in the industry for more than a decade. So there&apos;s lots of exciting stuff in here.
          </span>
          <button
            type="button"
            className="px-8 py-2 mt-2 rounded-xl text-sm bg-white text-black font-medium shadow-sm hover:bg-gray-100 transition-colors cursor-pointer"
            suppressHydrationWarning
          >
            Sign Up Now
          </button>
        </div>


        {/* ---------------Background Image & Gradient Overlay---------------- */}

        <Image
          alt="Banner"
          src="https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1775571051447-construction-site-with-cranes-european-business-quarter-daylight-wide-angle-nikon-z9-30mm-lens_1.png"
          width={2200}
          height={2200}
          unoptimized
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 z-0" />
      </div>
    </section>
  );
}
