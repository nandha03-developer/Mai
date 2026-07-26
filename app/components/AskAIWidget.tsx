"use client";
import React, { useState, useEffect, useRef } from "react";


          //------------Widget Data-------------------

const widgetModes = [
  {
    id: "help",
    text: "Need help?",
    gradient: "from-[#004E89] via-[#0066A1] to-[#0096C7]",
    shadow: "0 10px 25px -5px rgba(0, 102, 161, 0.6)",
    badgeBg: "bg-[#0066A1]",
    arrowBg: "bg-[#0066A1]",
    starColor: "text-[#7DD3FC]",
    icon: (
      <svg className="w-6 h-6 text-white drop-shadow" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.486 2 2 6.486 2 12v4.143C2 17.167 2.897 18 4 18h1a1 1 0 0 0 1-1v-5.143a1 1 0 0 0-1-1h-.908C4.648 6.987 7.978 4 12 4s7.352 2.987 7.908 6.857H19a1 1 0 0 0-1 1V18c0 1.103-.897 2-2 2h-2v-1h-4v3h6c2.206 0 4-1.794 4-4 1.103 0 2-.833 2-1.857V12c0-5.514-4.486-10-10-10z" />
      </svg>
    ),
  },
  {
    id: "talk",
    text: "Talk to MAI",
    gradient: "from-[#046A38] via-[#059669] to-[#10B981]",
    shadow: "0 10px 25px -5px rgba(5, 150, 105, 0.6)",
    badgeBg: "bg-[#059669]",
    arrowBg: "bg-[#059669]",
    starColor: "text-[#6EE7B7]",
    icon: (
      <div className="flex flex-col items-center justify-center">
        <svg className="w-5 h-5 text-white drop-shadow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
        <div className="flex gap-0.5 mt-0.5 items-end h-1.5">
          <span className="w-0.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="w-0.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="w-0.5 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    ),
  },
  {
    id: "ask",
    text: "Ask MAI AI",
    gradient: "from-[#D97706] via-[#EAB308] to-[#F59E0B]",
    shadow: "0 10px 25px -5px rgba(234, 179, 8, 0.6)",
    badgeBg: "bg-gradient-to-r from-[#D97706] to-[#EAB308]",
    arrowBg: "bg-[#EAB308]",
    starColor: "text-[#FDE047]",
    icon: (
      <svg className="w-6 h-6 text-white drop-shadow" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        <path d="M6 3L7.2 6.8L11 8L7.2 9.2L6 13L4.8 9.2L1 8L4.8 6.8L6 3Z" className="opacity-80" />
      </svg>
    ),
  },
];

export default function AskAIWidget() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // Position state for drag & drop
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ startX: number; startY: number; posX: number; posY: number }>({
    startX: 0,
    startY: 0,
    posX: 0,
    posY: 0,
  });

  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! How can I assist you with your project today?" },
  ]);
  const [input, setInput] = useState("");


  // Auto-cycle modes every 3.5s when modal is closed
  useEffect(() => {
    if (isOpen) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % widgetModes.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isOpen]);

  const mode = widgetModes[currentIdx];

  // Dragging Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isOpen) return;
    setIsDragging(true);
    const widgetBounds = e.currentTarget.getBoundingClientRect();
    const currentX = position?.x ?? widgetBounds.left;
    const currentY = position?.y ?? widgetBounds.top;
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      posX: currentX,
      posY: currentY,
    };
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isOpen || !e.touches[0]) return;
    setIsDragging(true);
    const touch = e.touches[0];
    const widgetBounds = e.currentTarget.getBoundingClientRect();
    const currentX = position?.x ?? widgetBounds.left;
    const currentY = position?.y ?? widgetBounds.top;
    dragStartRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      posX: currentX,
      posY: currentY,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) 
      return;
      const dx = e.clientX - dragStartRef.current.startX;
      const dy = e.clientY - dragStartRef.current.startY;
      setPosition({
        x: Math.max(10, Math.min(window.innerWidth - 200, dragStartRef.current.posX + dx)),
        y: Math.max(10, Math.min(window.innerHeight - 80, dragStartRef.current.posY + dy)),
      });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || !e.touches[0]) return;
      const touch = e.touches[0];
      const dx = touch.clientX - dragStartRef.current.startX;
      const dy = touch.clientY - dragStartRef.current.startY;
      setPosition({
        x: Math.max(10, Math.min(window.innerWidth - 200, dragStartRef.current.posX + dx)),
        y: Math.max(10, Math.min(window.innerHeight - 80, dragStartRef.current.posY + dy)),
      });
    };

    const handleDragEnd = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleDragEnd);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleDragEnd);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleDragEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleDragEnd);
    };
  }, [isDragging]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Thank you for reaching out! You can post a project or connect with verified UK traders directly on MAI.",
        },
      ]);
    }, 800);
  };

  return (
    <div className="font-sans">


    {/* -------------------Draggable Widget Container------------------ */}

      <div
        style={{
          position: "fixed",
          left: position ? `${position.x}px` : "auto",
          top: position ? `${position.y}px` : "auto",
          right: position ? "auto" : "24px",
          bottom: position ? "auto" : "24px",
          zIndex: 9999,
          cursor: isDragging ? "grabbing" : "grab",
          userSelect: "none",
          touchAction: "none",
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className="flex items-center gap-2 select-none"
      >


      {/* ----------------Left Side: Circular Button---------------- */}

        <div className="relative group flex-shrink-0">
          <button
            onClick={() => {
              if (!isDragging) setIsOpen(!isOpen);
            }}
            aria-label={mode.text}
            className="relative focus:outline-none cursor-pointer">


          {/* ---------------Outer Star Icon matching current theme color-------------- */}

            <div className={`absolute -top-2.5 -right-2.5 z-20 pointer-events-none ${mode.starColor} transition-colors duration-500 animate-bounce`} style={{ animationDuration: "2.5s" }}>
              <svg className="w-4 h-4 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
              </svg>
            </div>


          {/* -----------------Main Circle Icon Button--------------- */}

            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center text-white relative z-10 overflow-hidden bg-gradient-to-br ${mode.gradient} hover:scale-105 transition-all duration-500 border border-white/30`}
              style={{ boxShadow: mode.shadow }}
            >
              <div className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-br from-white/35 via-transparent to-black/25" />
              

            {/* -------------------Dynamic Animated Icon-------------------- */}

              <div className="relative z-10 transition-transform duration-300 hover:scale-110">
                {mode.icon}
              </div>
            </div>
          </button>
        </div>


      {/* --------------Right Side: Tooltip Badge / Pill attached to button----------------- */}

        <div className="flex items-center">
          <div
            onClick={() => {
              if (!isDragging) setIsOpen(!isOpen);
            }}
            className={`cursor-pointer relative px-4 py-2 rounded-full ${mode.badgeBg} text-white text-xs sm:text-sm font-bold shadow-lg transition-all duration-500 transform hover:scale-105 flex items-center gap-1.5 border border-white/20 whitespace-nowrap`}
          >


          {/* ------------Pointer Arrow on Left side of Pill pointing to circle------------ */}

            <div className={`absolute left-[-4px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 ${mode.arrowBg} transition-colors duration-500`} />

            <span className="transition-all duration-300">{mode.text}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-ping" />
          </div>
        </div>
      </div>


    {/* ---------------AI Assistant Chat Modal Drawer---------------- */}

      {isOpen && (
        <div
          style={{
            position: "fixed",
            left: position ? `${Math.min(position.x, window.innerWidth - 390)}px` : "auto",
            top: position ? `${Math.max(20, position.y - 380)}px` : "auto",
            right: position ? "auto" : "24px",
            bottom: position ? "auto" : "90px",
            zIndex: 10000,
          }}
          className="w-[90vw] sm:w-[380px] bg-[#020D18] border border-white/20 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col text-white backdrop-blur-xl animate-in fade-in duration-200"
        >



        {/* -----------------Dynamic Header matching current mode--------------- */}

          <div className={`bg-gradient-to-r ${mode.gradient} p-4 flex items-center justify-between transition-colors duration-500`}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                {mode.icon}
              </div>
              <div>
                <h4 className="font-bold text-sm text-white leading-none">MAI AI Assistant</h4>
                <span className="text-[11px] text-white/80 font-medium">{mode.text} • Online</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white text-lg font-bold w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
            >
              ✕
            </button>
          </div>


        {/* -------------------Messages Body-------------------- */}

          <div className="p-4 space-y-3 max-h-[320px] overflow-y-auto bg-[#030B14]/90 text-xs sm:text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-[#1F5CAC] text-white rounded-br-none"
                      : "bg-white/10 text-slate-100 border border-white/10 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>


        {/* ----------------------Input Form---------------------- */}

          <form onSubmit={handleSend} className="p-3 bg-[#020D18] border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your query..."
              className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400/60 placeholder-white/40"
            />
            <button
              type="submit"
              className={`bg-gradient-to-r ${mode.gradient} text-white px-4 py-2 rounded-full font-semibold text-xs hover:opacity-90 transition-opacity`}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
