"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = window.innerHeight * 0.85;
      if (window.scrollY > heroThreshold) {
        setScrolled(true);
        setShowSearch(true);
      } else {
        setScrolled(false);
        setShowSearch(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">


    {/* -----------------Top Header Bar--------------- */}

      <div className="flex items-center justify-between pointer-events-auto px-4 sm:px-10 xl:px-24 h-22" style={{ background: 'linear-gradient(90deg, rgb(10, 22, 40) 0%, rgb(13, 31, 60) 100%)', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <Image
            src="https://d2iyhd3v3rvz2k.cloudfront.net/commonFiles/1754994240150-Group_5258.png"
            alt="Myproject.ai"
            width={2200}
            height={2200}
            className="w-22 md:w-24 xl:w-28 h-auto brightness-0 invert"
            priority
          />
        </Link>


        {/* --------------Animated Search Bar------------------- */}

        <AnimatePresence>
          {showSearch && (
            <motion.div
              key="header-search"
              initial={{ opacity: 0, scaleX: 0.7, y: -6 }}
              animate={{ opacity: 1, scaleX: 1, y: 0 }}
              exit={{ opacity: 0, scaleX: 0.7, y: -6 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="hidden lg:flex flex-1 mx-8 max-w-[480px] origin-center"
            >
              <div className="flex flex-col items-center gap-5 w-full">
                <div className="flex items-center w-full bg-white rounded-full shadow-lg overflow-hidden h-[50px]">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Here"
                    className="flex-1 h-full px-6 text-[15px] text-gray-700 bg-transparent outline-none placeholder-gray-400 font-medium"
                  />
                  <button className="flex items-center justify-center w-[40px] h-[40px] mr-[5px] rounded-full transition hover:scale-95">
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="17" cy="17" r="16.5" fill="white" stroke="#EDEDED"></circle>
                      <path d="M16.5 23.9968C20.366 23.9968 23.5 20.8628 23.5 16.9968C23.5 13.1308 20.366 9.99683 16.5 9.99683C12.634 9.99683 9.5 13.1308 9.5 16.9968C9.5 20.8628 12.634 23.9968 16.5 23.9968Z" stroke="#003F6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      <path d="M16.5 12.9968C17.5609 12.9968 18.5783 13.4183 19.3284 14.1684C20.0786 14.9185 20.5 15.936 20.5 16.9968" stroke="#003F6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      <path d="M21.5 21.9968L24.5 24.9968" stroke="#003F6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>


        {/* -----------------Right Action Items----------------- */}

        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            className="flex items-center justify-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold text-[#1a1206] transition-all hover:brightness-105 active:scale-[0.98] cursor-pointer"
            style={{ background: 'linear-gradient(135deg, rgb(245, 179, 1), rgb(232, 163, 23))', boxShadow: 'rgba(232, 163, 23, 0.35) 0px 4px 14px' }}
            suppressHydrationWarning
          >
            MAI AWARDS
          </button>

          <div
            className="relative inline-block text-left py-2"
            onMouseEnter={() => setSignInOpen(true)}
            onMouseLeave={() => setSignInOpen(false)}
          >
            <div className="cursor-pointer">
              <div
                className={`flex items-center gap-2.5 cursor-pointer px-3 py-1.5 rounded-full transition-all ${signInOpen ? "bg-[#3e4856]/90 border-white/20 shadow-md" : "bg-white/10 border-white/10 hover:bg-white/15"
                  }`}
                style={{ border: '1px solid rgba(255, 255, 255, 0.15)' }}
              >
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, rgb(30, 138, 201), rgb(0, 63, 107))' }}>
                  <svg width="16" height="16" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white" style={{ opacity: 1 }}>
                    <circle opacity="0.25" cx="17" cy="17" r="17" fill="white"></circle>
                    <path opacity="0.4" d="M17.0026 8.33203C14.6009 8.33203 12.6484 10.2845 12.6484 12.6862C12.6484 15.042 14.4909 16.9487 16.8926 17.0312C16.9659 17.022 17.0393 17.022 17.0943 17.0312H17.1584C18.2853 16.9936 19.3535 16.5192 20.137 15.7084C20.9204 14.8975 21.3579 13.8137 21.3568 12.6862C21.3568 10.2845 19.4043 8.33203 17.0026 8.33203Z" fill="white"></path>
                    <path d="M21.6569 19.4663C19.0994 17.7612 14.9285 17.7612 12.3527 19.4663C11.1885 20.2454 10.5469 21.2996 10.5469 22.4271C10.5469 23.5546 11.1885 24.5996 12.3435 25.3696C13.6269 26.2313 15.3135 26.6621 17.0002 26.6621C18.6869 26.6621 20.3735 26.2313 21.6569 25.3696C22.8119 24.5904 23.4535 23.5454 23.4535 22.4087C23.4444 21.2812 22.8119 20.2363 21.6569 19.4663Z" fill="white"></path>
                  </svg>
                </div>
                <span className="text-white font-semibold text-sm">Sign In</span>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  height="12"
                  width="12"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`transition-transform duration-200 ${signInOpen ? "rotate-180 text-white" : "text-white/40"}`}
                >
                  <path d="M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"></path>
                </svg>
              </div>
            </div>


          {/* -----------------Dropdown Menu Popup------------------ */}

            <AnimatePresence>
              {signInOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-1.5 w-52 rounded-2xl p-3 shadow-2xl backdrop-blur-xl border border-white/10 z-50 overflow-hidden"
                  style={{
                    background: "linear-gradient(160deg, #0d1e34 0%, #0a1729 100%)",
                    boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(255, 255, 255, 0.08)"
                  }}
                >
                  <div className="flex flex-col gap-1 py-1">
                    <Link
                      href="/signin/project-owner"
                      className="px-4 py-3 rounded-xl text-white/90 text-[14px] hover:bg-white/10 hover:text-white transition-all flex items-center justify-between font-semibold"
                    >
                      <span>Project Owner</span>
                    </Link>
                    <Link
                      href="/signin/trader"
                      className="px-4 py-3 rounded-xl text-white/90 text-[14px] hover:bg-white/10 hover:text-white transition-all flex items-center justify-between font-semibold"
                    >
                      <span>Trader</span>
                    </Link>
                    <Link
                      href="/signin/intern"
                      className="px-4 py-3 rounded-xl text-white/90 text-[14px] hover:bg-white/10 hover:text-white transition-all flex items-center justify-between font-semibold"
                    >
                      <span>Intern</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>


      {/* ------------------Mobile Actions--------------- */}

        <div className="flex items-center gap-3 lg:hidden">
          <AnimatePresence>
            {showSearch && (
              <motion.button
                key="mobile-search"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                suppressHydrationWarning
                className="flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 transition-colors cursor-pointer border border-white/20"
                aria-label="Search"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>
          <button suppressHydrationWarning className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
            <svg width="16" height="16" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white" style={{ opacity: 1 }}>
              <circle opacity="0.25" cx="17" cy="17" r="17" fill="white"></circle>
              <path opacity="0.4" d="M17.0026 8.33203C14.6009 8.33203 12.6484 10.2845 12.6484 12.6862C12.6484 15.042 14.4909 16.9487 16.8926 17.0312C16.9659 17.022 17.0393 17.022 17.0943 17.0312H17.1584C18.2853 16.9936 19.3535 16.5192 20.137 15.7084C20.9204 14.8975 21.3579 13.8137 21.3568 12.6862C21.3568 10.2845 19.4043 8.33203 17.0026 8.33203Z" fill="white"></path>
              <path d="M21.6569 19.4663C19.0994 17.7612 14.9285 17.7612 12.3527 19.4663C11.1885 20.2454 10.5469 21.2996 10.5469 22.4271C10.5469 23.5546 11.1885 24.5996 12.3435 25.3696C13.6269 26.2313 15.3135 26.6621 17.0002 26.6621C18.6869 26.6621 20.3735 26.2313 21.6569 25.3696C22.8119 24.5904 23.4535 23.5454 23.4535 22.4087C23.4444 21.2812 22.8119 20.2363 21.6569 19.4663Z" fill="white"></path>
            </svg>
          </button>
          <button
            className="text-white text-2xl focus:outline-none cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            suppressHydrationWarning
          >
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="28" width="28" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6h16v2H4zm4 5h12v2H8zm5 5h7v2h-7z"></path>
            </svg>
          </button>
        </div>
      </div>


    {/* -----------------Sub Navigation Bar-------------------- */}

      <div
        className="hidden lg:flex items-center justify-between px-6 sm:px-10 xl:px-24 h-11 backdrop-blur-sm border-b border-white/10"
        style={{
          background: "linear-gradient(90deg, rgba(5, 12, 28, 0.45) 0%, rgba(10, 22, 40, 0.45) 100%)",
        }}
      >
        <div className="flex items-center gap-1">
          <div className="relative">
            <Link href="/">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-md cursor-pointer text-[12px] xl:text-[14px] tracking-wide transition-all font-medium text-white/85 hover:text-white hover:bg-[#3e4856]/90 hover:shadow-sm border border-transparent hover:border-white/20" style={{ textShadow: "rgba(0, 0, 0, 0.8) 0px 1px 4px" }}>
                Home
              </span>
            </Link>
          </div>
          <div
            className="relative group py-2"
            onMouseEnter={() => setHowItWorksOpen(true)}
            onMouseLeave={() => setHowItWorksOpen(false)}
          >
            <span
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md cursor-pointer text-[12px] xl:text-[14px] tracking-wide transition-all font-medium ${howItWorksOpen ? "bg-[#3e4856]/90 text-white shadow-sm border border-white/20" : "text-white/85 hover:text-white hover:bg-[#3e4856]/90 border border-transparent hover:border-white/20"
                }`}
              style={{ textShadow: "rgba(0, 0, 0, 0.8) 0px 1px 4px" }}
            >
              How It Works
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 512 512"
                className={`transition-transform duration-200 ${howItWorksOpen ? "rotate-180" : "rotate-0"}`}
                height="11"
                width="11"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"></path>
              </svg>
            </span>


          {/* -----------------Dropdown Menu Popup----------------- */}

            <AnimatePresence>
              {howItWorksOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute left-0 top-full mt-1 w-46 rounded-2xl p-3 shadow-2xl backdrop-blur-xl border border-white/10 z-50 overflow-hidden"
                  style={{
                    background: "linear-gradient(160deg, #0d1e34 0%, #0a1729 100%)",
                    boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(255, 255, 255, 0.08)"
                  }}
                >
                  <div className="flex flex-col gap-1 py-1">
                    <Link
                      href="/how-it-works/project-owner"
                      className="px-4 py-3 rounded-xl text-white/90 text-[14px] hover:bg-white/10 hover:text-white transition-all flex items-center justify-between"
                    >
                      <span>Project Owner</span>
                    </Link>
                    <Link
                      href="/how-it-works/trader"
                      className="px-4 py-3 rounded-xl text-white/90 text-[14px] hover:bg-white/10 hover:text-white transition-all flex items-center justify-between"
                    >
                      <span>Trader</span>
                    </Link>
                    <Link
                      href="/how-it-works/intern"
                      className="px-4 py-3 rounded-xl text-white/90 text-[14px] hover:bg-white/10 hover:text-white transition-all flex items-center justify-between"
                    >
                      <span>Intern</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="relative">
            <Link href="/projects">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-md cursor-pointer text-[12px] xl:text-[14px] tracking-wide transition-all font-medium text-white/85 hover:text-white hover:bg-[#3e4856]/90 hover:shadow-sm border border-transparent hover:border-white/20" style={{ textShadow: "rgba(0, 0, 0, 0.8) 0px 1px 4px" }}>
                Projects
              </span>
            </Link>
          </div>
          <div className="relative">
            <Link href="/blogs">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-md cursor-pointer text-[12px] xl:text-[14px] tracking-wide transition-all font-medium text-white/85 hover:text-white hover:bg-[#3e4856]/90 hover:shadow-sm border border-transparent hover:border-white/20" style={{ textShadow: "rgba(0, 0, 0, 0.8) 0px 1px 4px" }}>
                Blogs
              </span>
            </Link>
          </div>
          <div className="relative">
            <Link href="/community">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-md cursor-pointer text-[12px] xl:text-[14px] tracking-wide transition-all font-medium text-white/85 hover:text-white hover:bg-[#3e4856]/90 hover:shadow-sm border border-transparent hover:border-white/20" style={{ textShadow: "rgba(0, 0, 0, 0.8) 0px 1px 4px" }}>
                Ask Community
              </span>
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Link target="_self" className="flex items-end gap-1.5 px-3 rounded-full text-white text-[11px] xl:text-[14px] font-medium uppercase tracking-wider cursor-pointer" href="/post-a-project">
              <svg width="20" height="20" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                <path opacity="0.4" d="M17.5405 2.16663H8.46214C4.5188 2.16663 2.16797 4.51746 2.16797 8.46079V17.5283C2.16797 21.4825 4.5188 23.8333 8.46214 23.8333H17.5296C21.473 23.8333 23.8238 21.4825 23.8238 17.5391V8.46079C23.8346 4.51746 21.4838 2.16663 17.5405 2.16663Z" fill="white"></path>
                <path d="M17.3346 12.1875H13.8138V8.66663C13.8138 8.22246 13.4455 7.85413 13.0013 7.85413C12.5571 7.85413 12.1888 8.22246 12.1888 8.66663V12.1875H8.66797C8.2238 12.1875 7.85547 12.5558 7.85547 13C7.85547 13.4441 8.2238 13.8125 8.66797 13.8125H12.1888V17.3333C12.1888 17.7775 12.5571 18.1458 13.0013 18.1458C13.4455 18.1458 13.8138 17.7775 13.8138 17.3333V13.8125H17.3346C17.7788 13.8125 18.1471 13.4441 18.1471 13C18.1471 12.5558 17.7788 12.1875 17.3346 12.1875Z" fill="white"></path>
              </svg>
              Post a Project
            </Link>
            <div style={{ width: "1px", height: "16px", background: "rgba(255, 255, 255, 0.12)" }}></div>
          </div>
          <div className="flex items-center gap-2">
            <Link target="_self" className="flex items-end gap-1.5 px-3 rounded-full text-white text-[11px] xl:text-[14px] font-medium uppercase tracking-wider cursor-pointer" href="/projects">
              <svg width="20" height="20" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                <path opacity="0.4" d="M10.3035 4.58106L19.5769 9.21773C23.7369 11.2977 23.7369 14.6994 19.5769 16.7794L10.3035 21.4161C4.06352 24.5361 1.51768 21.9794 4.63768 15.7502L5.58018 13.8761C5.85102 13.3236 5.85102 12.6844 5.58018 12.1319L4.63768 10.2469C1.51768 4.01772 4.07435 1.46106 10.3035 4.58106Z" fill="white"></path>
                <path d="M16.0766 13.8125H10.2266C9.7824 13.8125 9.41406 13.4442 9.41406 13C9.41406 12.5558 9.7824 12.1875 10.2266 12.1875H16.0766C16.5207 12.1875 16.8891 12.5558 16.8891 13C16.8891 13.4442 16.5207 13.8125 16.0766 13.8125Z" fill="white"></path>
              </svg>
              Send Proposals
            </Link>
            <div style={{ width: "1px", height: "16px", background: "rgba(255, 255, 255, 0.12)" }}></div>
          </div>
          <div className="flex items-center gap-2">
            <Link target="_self" className="flex items-end gap-1.5 px-3 rounded-full text-white text-[11px] xl:text-[14px] font-medium uppercase tracking-wider cursor-pointer" href="/projects">
              <svg width="20" height="20" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                <path opacity="0.9" d="M22.8496 7.5603C21.9287 6.54197 20.3904 6.0328 18.1587 6.0328H17.8987V5.98947C17.8987 4.16947 17.8987 1.91614 13.8254 1.91614H12.1787C8.10541 1.91614 8.10541 4.1803 8.10541 5.98947V6.04364H7.84541C5.60291 6.04364 4.07541 6.5528 3.15457 7.57114C2.08207 8.7628 2.11458 10.3661 2.22291 11.4603L2.23374 11.5361L2.34207 12.6736C2.35291 12.6845 2.37457 12.7061 2.39624 12.717C2.75374 12.9553 3.12207 13.1936 3.51207 13.4103C3.66374 13.5078 3.82624 13.5945 3.98874 13.6811C5.84124 14.6995 7.87791 15.382 9.94707 15.7178C10.0446 16.7361 10.4887 17.9278 12.8612 17.9278C15.2337 17.9278 15.6996 16.747 15.7754 15.6961C17.9854 15.3386 20.1196 14.5695 22.0479 13.4428C22.1129 13.4103 22.1562 13.3778 22.2104 13.3453C22.7087 13.0636 23.1746 12.7603 23.6296 12.4245C23.6527 12.4123 23.6715 12.3934 23.6837 12.3703L23.7271 11.9803L23.7812 11.4711C23.7921 11.4061 23.7921 11.352 23.8029 11.2761C23.8896 10.182 23.8679 8.68697 22.8496 7.5603ZM14.1829 14.9811C14.1829 16.1295 14.1829 16.3028 12.8504 16.3028C11.5179 16.3028 11.5179 16.097 11.5179 14.992V13.627H14.1829V14.9811ZM9.65458 6.0328V5.98947C9.65458 4.1478 9.65458 3.4653 12.1787 3.4653H13.8254C16.3496 3.4653 16.3496 4.15864 16.3496 5.98947V6.04364H9.65458V6.0328Z" fill="white"></path>
                <path opacity="0.3" d="M22.2082 13.325L22.0457 13.4225C20.1089 14.548 17.9834 15.3116 15.7732 15.6758C15.6865 16.7158 15.2315 17.9075 12.859 17.9075C10.4865 17.9075 10.0315 16.7266 9.94484 15.6975C7.87568 15.3725 5.83901 14.69 3.98651 13.6608C3.82401 13.5741 3.66151 13.4875 3.50984 13.39C3.11984 13.1733 2.75151 12.935 2.39401 12.6966C2.37234 12.6858 2.35068 12.6641 2.33984 12.6533L3.00068 19.7058C3.22818 21.8616 4.11651 24.0825 8.88318 24.0825H17.1382C21.9048 24.0825 22.7932 21.8616 23.0207 19.695L23.7032 12.35C23.691 12.3731 23.6721 12.3919 23.649 12.4041C23.1832 12.74 22.7065 13.0541 22.2082 13.325Z" fill="white"></path>
              </svg>
              Apply Internship
            </Link>
          </div>
        </div>
      </div>


    {/* ---------------Mobile Drawer Navigation------------------- */}

      <AnimatePresence>
        {mobileMenuOpen && (
          <>


          {/* -------------Backdrop Overlay----------------- */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 z-[150]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="lg:hidden fixed top-0 right-0 w-[88%] max-w-[360px] h-full bg-white z-[200] shadow-2xl flex flex-col justify-between"
            >
              <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col">
               
               
              {/* -------------------Header with Logo and Close Button------------ */}

                <div className="flex items-center justify-between pb-4 border-b border-gray-100/80">
                  <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2">
                    <Image
                      src="/logo-dark.webp"
                      alt="MAI Logo"
                      width={160}
                      height={50}
                      className="h-10 w-auto object-contain"
                      priority
                    />
                  </Link>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-9 h-9 rounded-full bg-[#EBF3FB] flex items-center justify-center text-[#1E8AC9] hover:bg-[#dcebf8] transition-colors"
                    suppressHydrationWarning
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>


              {/* -------------------Sign In / Register Card----------------- */}

                <div className="mt-4 mb-2">
                  <div className="w-full flex items-center justify-between p-3.5 rounded-[20px] bg-[#EBF4FC] border border-[#D0E5F7] cursor-pointer hover:bg-[#e2f0fb] transition-colors">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1E8AC9 0%, #003F6B 100%)" }}>
                        <svg width="22" height="22" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle opacity="0.25" cx="17" cy="17" r="17" fill="white"></circle>
                          <path opacity="0.6" d="M17.0026 8.33203C14.6009 8.33203 12.6484 10.2845 12.6484 12.6862C12.6484 15.042 14.4909 16.9487 16.8926 17.0312C16.9659 17.022 17.0393 17.022 17.0943 17.0312H17.1584C18.2853 16.9936 19.3535 16.5192 20.137 15.7084C20.9204 14.8975 21.3579 13.8137 21.3568 12.6862C21.3568 10.2845 19.4043 8.33203 17.0026 8.33203Z" fill="white"></path>
                          <path d="M21.6569 19.4663C19.0994 17.7612 14.9285 17.7612 12.3527 19.4663C11.1885 20.2454 10.5469 21.2996 10.5469 22.4271C10.5469 23.5546 11.1885 24.5996 12.3435 25.3696C13.6269 26.2313 15.3135 26.6621 17.0002 26.6621C18.6869 26.6621 20.3735 26.2313 21.6569 25.3696C22.8119 24.5904 23.4535 23.5454 23.4535 22.4087C23.4444 21.2812 22.8119 20.2363 21.6569 19.4663Z" fill="white"></path>
                        </svg>
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-[#003F6B] font-bold text-[15px]">Sign In / Register</span>
                        <span className="text-[#5B7996] text-[12px] font-medium">Access your MAI account</span>
                      </div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B7996" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </div>


              {/* -----------------Quick Actions Section--------------- */}

                <div className="pt-5 pb-5 border-b border-gray-100/80">
                  <h3 className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-wider mb-3.5">
                    QUICK ACTIONS
                  </h3>
                  <div className="flex flex-col gap-2.5">
                    <Link
                      href="/post-a-project"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-[12px] text-white font-semibold text-[15px] transition-transform active:scale-[0.99]"
                      style={{ background: "linear-gradient(90deg, #1369A1 0%, #1A8BC9 100%)" }}
                    >
                      <svg width="20" height="20" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                        <path opacity="0.4" d="M17.5405 2.16663H8.46214C4.5188 2.16663 2.16797 4.51746 2.16797 8.46079V17.5283C2.16797 21.4825 4.5188 23.8333 8.46214 23.8333H17.5296C21.473 23.8333 23.8238 21.4825 23.8238 17.5391V8.46079C23.8346 4.51746 21.4838 2.16663 17.5405 2.16663Z" fill="white"></path>
                        <path d="M17.3346 12.1875H13.8138V8.66663C13.8138 8.22246 13.4455 7.85413 13.0013 7.85413C12.5571 7.85413 12.1888 8.22246 12.1888 8.66663V12.1875H8.66797C8.2238 12.1875 7.85547 12.5558 7.85547 13C7.85547 13.4441 8.2238 13.8125 8.66797 13.8125H12.1888V17.3333C12.1888 17.7775 12.5571 18.1458 13.0013 18.1458C13.4455 18.1458 13.8138 17.7775 13.8138 17.3333V13.8125H17.3346C17.7788 13.8125 18.1471 13.4441 18.1471 13C18.1471 12.5558 17.7788 12.1875 17.3346 12.1875Z" fill="white"></path>
                      </svg>
                      <span>Post Project</span>
                    </Link>

                    <Link
                      href="/projects"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-[12px] text-white font-semibold text-[15px] transition-transform active:scale-[0.99]"
                      style={{ background: "linear-gradient(90deg, #1369A1 0%, #1A8BC9 100%)" }}
                    >
                      <svg width="20" height="20" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                        <path opacity="0.9" d="M22.8496 7.5603C21.9287 6.54197 20.3904 6.0328 18.1587 6.0328H17.8987V5.98947C17.8987 4.16947 17.8987 1.91614 13.8254 1.91614H12.1787C8.10541 1.91614 8.10541 4.1803 8.10541 5.98947V6.04364H7.84541C5.60291 6.04364 4.07541 6.5528 3.15457 7.57114C2.08207 8.7628 2.11458 10.3661 2.22291 11.4603L2.23374 11.5361L2.34207 12.6736C2.35291 12.6845 2.37457 12.7061 2.39624 12.717C2.75374 12.9553 3.12207 13.1936 3.51207 13.4103C3.66374 13.5078 3.82624 13.5945 3.98874 13.6811C5.84124 14.6995 7.87791 15.382 9.94707 15.7178C10.0446 16.7361 10.4887 17.9278 12.8612 17.9278C15.2337 17.9278 15.6996 16.747 15.7754 15.6961C17.9854 15.3386 20.1196 14.5695 22.0479 13.4428C22.1129 13.4103 22.1562 13.3778 22.2104 13.3453C22.7087 13.0636 23.1746 12.7603 23.6296 12.4245C23.6527 12.4123 23.6715 12.3934 23.6837 12.3703L23.7271 11.9803L23.7812 11.4711C23.7921 11.4061 23.7921 11.352 23.8029 11.2761C23.8896 10.182 23.8679 8.68697 22.8496 7.5603ZM14.1829 14.9811C14.1829 16.1295 14.1829 16.3028 12.8504 16.3028C11.5179 16.3028 11.5179 16.097 11.5179 14.992V13.627H14.1829V14.9811ZM9.65458 6.0328V5.98947C9.65458 4.1478 9.65458 3.4653 12.1787 3.4653H13.8254C16.3496 3.4653 16.3496 4.15864 16.3496 5.98947V6.04364H9.65458V6.0328Z" fill="white"></path>
                        <path opacity="0.3" d="M22.2082 13.325L22.0457 13.4225C20.1089 14.548 17.9834 15.3116 15.7732 15.6758C15.6865 16.7158 15.2315 17.9075 12.859 17.9075C10.4865 17.9075 10.0315 16.7266 9.94484 15.6975C7.87568 15.3725 5.83901 14.69 3.98651 13.6608C3.82401 13.5741 3.66151 13.4875 3.50984 13.39C3.11984 13.1733 2.75151 12.935 2.39401 12.6966C2.37234 12.6858 2.35068 12.6641 2.33984 12.6533L3.00068 19.7058C3.22818 21.8616 4.11651 24.0825 8.88318 24.0825H17.1382C21.9048 24.0825 22.7932 21.8616 23.0207 19.695L23.7032 12.35C23.691 12.3731 23.6721 12.3919 23.649 12.4041C23.1832 12.74 22.7065 13.0541 22.2082 13.325Z" fill="white"></path>
                      </svg>
                      <span>Apply Internship</span>
                    </Link>

                    <Link
                      href="/projects"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-[12px] text-white font-semibold text-[15px] transition-transform active:scale-[0.99]"
                      style={{ background: "linear-gradient(90deg, #1369A1 0%, #1A8BC9 100%)" }}
                    >
                      <svg width="20" height="20" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                        <path opacity="0.4" d="M10.3035 4.58106L19.5769 9.21773C23.7369 11.2977 23.7369 14.6994 19.5769 16.7794L10.3035 21.4161C4.06352 24.5361 1.51768 21.9794 4.63768 15.7502L5.58018 13.8761C5.85102 13.3236 5.85102 12.6844 5.58018 12.1319L4.63768 10.2469C1.51768 4.01772 4.07435 1.46106 10.3035 4.58106Z" fill="white"></path>
                        <path d="M16.0766 13.8125H10.2266C9.7824 13.8125 9.41406 13.4442 9.41406 13C9.41406 12.5558 9.7824 12.1875 10.2266 12.1875H16.0766C16.5207 12.1875 16.8891 12.5558 16.8891 13C16.8891 13.4442 16.5207 13.8125 16.0766 13.8125Z" fill="white"></path>
                      </svg>
                      <span>Send Proposals</span>
                    </Link>
                  </div>
                </div>


                {/* ----------------Navigation Section------------------- */}

                <div className="pt-5">
                  <h3 className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2">
                    NAVIGATION
                  </h3>
                  <nav className="flex flex-col gap-1">
                    <Link
                      href="/"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3.5 px-2 py-2.5 text-[#0F2942] font-semibold text-[15px] hover:text-[#1369A1] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8FA0B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        <polyline points="9 22 9 12 15 12 15 22"></polyline>
                      </svg>
                      Home
                    </Link>

                    <div
                      className="flex items-center gap-3.5 px-2 py-2.5 text-[#0F2942] font-semibold text-[15px] cursor-pointer hover:text-[#1369A1] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8FA0B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                      </svg>
                      How It Works
                    </div>

                    <Link
                      href="/projects"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3.5 px-2 py-2.5 text-[#0F2942] font-semibold text-[15px] hover:text-[#1369A1] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8FA0B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                        <line x1="8" y1="21" x2="16" y2="21"></line>
                        <line x1="12" y1="17" x2="12" y2="21"></line>
                      </svg>
                      Projects
                    </Link>

                    <Link
                      href="/blogs"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3.5 px-2 py-2.5 text-[#0F2942] font-semibold text-[15px] hover:text-[#1369A1] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8FA0B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
                        <line x1="9" y1="9" x2="15" y2="9"></line>
                        <line x1="9" y1="13" x2="15" y2="13"></line>
                        <line x1="9" y1="17" x2="13" y2="17"></line>
                      </svg>
                      Blogs
                    </Link>

                    <div
                      className="flex items-center justify-between px-2 py-2.5 text-[#0F2942] font-semibold text-[15px] cursor-pointer hover:text-[#1369A1] transition-colors"
                    >
                      <div className="flex items-center gap-3.5">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8FA0B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                          <path d="M4 22h16"></path>
                          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
                          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
                          <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path>
                        </svg>
                        Mai Awards
                      </div>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A0AEC0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>

                    <Link
                      href="/community"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3.5 px-2 py-2.5 text-[#0F2942] font-semibold text-[15px] hover:text-[#1369A1] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8FA0B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 18v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                      Community
                    </Link>
                  </nav>
                </div>
              </div>


              {/* ---------------Bottom Help Section----------------- */}

              <div className="p-4 bg-[#F8FAFC] border-t border-gray-100">
                <p className="text-center text-[13px] font-semibold text-[#8FA0B5] mb-3">
                  Need help? We&apos;re here for you
                </p>
                <div className="flex gap-2.5">
                  <button suppressHydrationWarning className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[12px] bg-white border border-[#E2E8F0] text-[#0F2942] font-bold text-[13px] shadow-sm hover:bg-gray-50 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="23 7 16 12 23 17 23 7"></polygon>
                      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                    </svg>
                    Book Demo
                  </button>
                  <button
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[12px] text-white font-bold text-[13px] shadow-sm transition-transform active:scale-[0.98]"
                    style={{ background: "linear-gradient(90deg, #1369A1 0%, #1A8BC9 100%)" }}
                    suppressHydrationWarning
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    Contact Us
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
