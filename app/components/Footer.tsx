"use client";
import Image from "next/image";
import InteractiveFooterGrid from "./InteractiveFooterGrid";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#020D18] text-white font-[var(--font-montserrat)]">
      
      
     {/* ----------Interactive Mouse-Tracking Futuristic Grid & Background-------------- */}
      
      <InteractiveFooterGrid />


      {/* ------------------Ambient Glow Orbs----------------- */}

      <div
        className="pointer-events-none absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(0,229,255,0.15) 0%, rgba(0,229,255,0) 70%)",
          zIndex: 1,
          filter: "blur(60px)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-1/4 w-[450px] h-[450px] rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(77,184,255,0.18) 0%, rgba(77,184,255,0) 70%)",
          zIndex: 1,
          filter: "blur(60px)",
        }}
      />


      {/* ------------------Top CTA Banner Section------------------------ */}

      <div className="relative z-10 border-b border-white/[0.07] px-5 sm:px-10 xl:px-24 py-8 md:py-14">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 lg:gap-12">
          <div className="max-w-2xl">
            <p className="text-[#4DB8FF] text-xs sm:text-sm font-bold uppercase tracking-[0.25em] mb-3 md:mb-4">
              Start Today — It&apos;s Free
            </p>
            <h2 className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.08] tracking-tight">
              <span className="text-white">Let&apos;s </span>
              <span className="bg-gradient-to-r from-[#4DB8FF] via-[#00D4FF] to-[#0077B6] bg-clip-text text-transparent">
                Build{" "}
              </span>
              <br />
              <span className="text-white/80 text-2xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                Our Nation Great.
              </span>
            </h2>
            <p className="mt-4 md:mt-5 text-white/80 text-sm sm:text-base max-w-lg leading-relaxed font-normal">
              Connect with verified UK tradespeople or find your next project. MAI brings the right people together.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto flex-shrink-0">
            <a
              target="_self"
              className="group inline-flex items-center justify-center gap-2 bg-[#1F5CAC] hover:bg-[#164a8a] text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 text-sm shadow-[0_0_25px_rgba(31,92,172,0.4)] hover:shadow-[0_0_35px_rgba(31,92,172,0.65)] hover:-translate-y-0.5 active:translate-y-0"
              href="/post-a-project"
            >
              Post a Project
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M8.25 3.75H19.5a.75.75 0 0 1 .75.75v11.25a.75.75 0 0 1-1.5 0V6.31L5.03 20.03a.75.75 0 0 1-1.06-1.06L17.69 5.25H8.25a.75.75 0 0 1 0-1.5Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              target="_self"
              className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 text-sm hover:-translate-y-0.5 active:translate-y-0"
              href="/aboutus"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

     
      {/* -------------------Main Navigation & Info Columns----------------------- */}

      <div className="relative z-10 px-5 sm:px-10 xl:px-24 py-8 md:py-14">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 xl:gap-12">
          
          
          {/* ---------------Logo & Platform Info------------------ */}

          <div className="col-span-2 md:col-span-1 space-y-4 pr-0 md:pr-2">
            <Image
              alt="MAI Logo"
              width={2200}
              height={2200}
              unoptimized
              className="w-24 h-auto"
              src="https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1754994240150-Group_5258.png"
            />
            <p className="text-white text-sm sm:text-[16.5px] leading-relaxed">
              A premier platform connecting homeowners with certified, skilled Traders across the UK.
            </p>


            {/* -----------------Social Links-------------------- */}

            <div className="flex gap-2.5 flex-wrap pt-2">
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 shadow-md hover:scale-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20"
                aria-label="Facebook"
                href="https://www.facebook.com/profile.php?id=61555569370613"
                style={{ background: "#1877F2" }}
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 320 512"
                  className="w-3.5 h-3.5 text-white flex-shrink-0"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
                </svg>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 shadow-md hover:scale-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/20"
                aria-label="X / Twitter"
                href="https://x.com/MAI__UK"
                style={{ background: "#000000" }}
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  className="w-3.5 h-3.5 text-white flex-shrink-0"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                </svg>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 shadow-md hover:scale-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-red-500/20"
                aria-label="YouTube"
                href="https://www.youtube.com/@MAI_UK_"
                style={{ background: "#FF0000" }}
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 576 512"
                  className="w-3.5 h-3.5 text-white flex-shrink-0"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                </svg>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 shadow-md hover:scale-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink-500/20"
                aria-label="Instagram"
                href="https://www.instagram.com/mai_uk_/"
                style={{
                  background:
                    "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
                }}
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 448 512"
                  className="w-3.5 h-3.5 text-white flex-shrink-0"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                </svg>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 shadow-md hover:scale-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-600/20"
                aria-label="LinkedIn"
                href="https://in.linkedin.com/company/mai-uk"
                style={{ background: "#0A66C2" }}
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 448 512"
                  className="w-3.5 h-3.5 text-white flex-shrink-0"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
                </svg>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 shadow-md hover:scale-110 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/20"
                aria-label="WhatsApp"
                href="https://wa.me/442080043345"
                style={{ background: "#25D366" }}
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 448 512"
                  className="w-3.5 h-3.5 text-white flex-shrink-0"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                </svg>
              </a>
            </div>
          </div>


          {/* ---------------Company Links----------------- */}

          <div>
            <p className="text-[16px] font-bold uppercase tracking-[0.2em] text-white/35 mb-4">
              Company
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-2 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="/aboutus"
                >
                  <span className="h-px w-0 bg-[#4DB8FF] group-hover:w-3.5 transition-all duration-300 ease-out flex-shrink-0" />
                  About Us
                </a>
              </li>
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-2 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="/careers"
                >
                  <span className="h-px w-0 bg-[#4DB8FF] group-hover:w-3.5 transition-all duration-300 ease-out flex-shrink-0" />
                  Careers
                </a>
              </li>
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-2 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="/csr"
                >
                  <span className="h-px w-0 bg-[#4DB8FF] group-hover:w-3.5 transition-all duration-300 ease-out flex-shrink-0" />
                  CSR
                </a>
              </li>
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-2 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="/faq"
                >
                  <span className="h-px w-0 bg-[#4DB8FF] group-hover:w-3.5 transition-all duration-300 ease-out flex-shrink-0" />
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          
          {/* --------------------Platform Links----------------------- */}

          <div>
            <p className="text-[16px] font-bold uppercase tracking-[0.2em] text-white/35 mb-4">
              Platform
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-2 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="/contact-us"
                >
                  <span className="h-px w-0 bg-[#4DB8FF] group-hover:w-3.5 transition-all duration-300 ease-out flex-shrink-0" />
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-2 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="/terms-and-conditions"
                >
                  <span className="h-px w-0 bg-[#4DB8FF] group-hover:w-3.5 transition-all duration-300 ease-out flex-shrink-0" />
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-2 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="/privacy-policy"
                >
                  <span className="h-px w-0 bg-[#4DB8FF] group-hover:w-3.5 transition-all duration-300 ease-out flex-shrink-0" />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-2 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="/nda"
                >
                  <span className="h-px w-0 bg-[#4DB8FF] group-hover:w-3.5 transition-all duration-300 ease-out flex-shrink-0" />
                  NDA
                </a>
              </li>
            </ul>
          </div>


          {/* -----------------Contact Details--------------------- */}

          <div className="col-span-2 md:col-span-1">
            <p className="text-[16px] font-bold uppercase tracking-[0.2em] text-white/35 mb-4">
              Contact
            </p>
            <ul className="space-y-3.5">
              <li>
                <div className="flex items-start gap-3 text-sm sm:text-[16px] text-white/90">
                  <span className="mt-0.5 flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-lg bg-[#0077B6]/20 border border-[#0077B6]/30">
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      className="h-3 w-3 text-[#4DB8FF]"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7M7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 2.88-2.88 7.19-5 9.88C9.92 16.21 7 11.85 7 9" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </span>
                  <span className="break-words min-w-0 leading-snug">
                    1 De La Warr Way, Cambourne, Cambridge CB23 6DX
                  </span>
                </div>
              </li>
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-3 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="tel:+442080043345"
                >
                  <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-lg bg-[#0077B6]/20 border border-[#0077B6]/30 group-hover:bg-[#0077B6]/40 transition-colors duration-200">
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      className="h-3 w-3 text-[#4DB8FF]"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M6.54 5c.06.89.21 1.76.45 2.59l-1.2 1.2c-.41-1.2-.67-2.47-.76-3.79zm9.86 12.02c.85.24 1.72.39 2.6.45v1.49c-1.32-.09-2.59-.35-3.8-.75zM7.5 3H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.49c0-.55-.45-1-1-1-1.24 0-2.45-.2-3.57-.57a.8.8 0 0 0-.31-.05c-.26 0-.51.1-.71.29l-2.2 2.2a15.15 15.15 0 0 1-6.59-6.59l2.2-2.2c.28-.28.36-.67.25-1.02A11.4 11.4 0 0 1 8.5 4c0-.55-.45-1-1-1" />
                    </svg>
                  </span>
                  <span className="break-words min-w-0">+44 208 004 3345</span>
                </a>
              </li>
              <li>
                <a
                  target="_self"
                  className="group flex items-center gap-3 text-sm sm:text-[16px] text-white/90 hover:text-white transition-colors duration-200"
                  href="mailto:info@myproject.ai"
                >
                  <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-lg bg-[#0077B6]/20 border border-[#0077B6]/30 group-hover:bg-[#0077B6]/40 transition-colors duration-200">
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      className="h-3 w-3 text-[#4DB8FF]"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zm-2 0-8 5-8-5zm0 12H4V8l8 5 8-5z" />
                    </svg>
                  </span>
                  <span className="break-words min-w-0">info@myproject.ai</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>


      {/* ------------------GDPR Badge Section--------------------- */}

      <div className="relative z-10 px-5 sm:px-10 xl:px-24 my-2">
        <div className="max-w-[1400px] mx-auto">
          <Image
            alt="MAI Copyright"
            width={60}
            height={50}
            unoptimized
            className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] object-contain"
            src="https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/EUGDPRComplaint.png"
          />
        </div>
      </div>


      {/* --------------------Bottom Legal Copyright Bar----------------- */}

      <div className="relative z-10 border-t border-white/[0.06] px-5 sm:px-10 xl:px-24 py-5 mt-4">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[12px] text-white/40 text-center sm:text-left leading-relaxed">
            © 2023 - 2026 MAI Corporation Ltd. MAI Corporation Ltd is a UK-based
            holding company overseeing subsidiaries and affiliated operations across
            the UK, EU, Asia and Africa. Incorporated in England &amp; Wales under  Company
            <br />
            <span className="block text-center">
              No. 15469340. All rights reserved.
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}