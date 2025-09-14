"use client";
import React from "react";
import Image from "next/image";

const labels = [
  { text: "Goals", color: "bg-yellow-400", position: "top-[21%] left-[24%]" },
  { text: "Planning", color: "bg-lime-500", position: "top-[25%] left-[20%] rotate-[15deg]" },

  { text: "Wireframes", color: "bg-purple-500", position: "top-[14.6%] right-[29%] rotate-[-10deg]" },
  { text: "Testing strategies", color: "bg-red-500", position: "top-[24%] right-[29%] z-10 rotate-[34deg]" },
  { text: "Design System", color: "bg-orange-400", position: "top-[20%] right-[26%]  z-10" },
  { text: "Development", color: "bg-blue-600", position: "top-[25%] right-[24%] rotate-[-10deg]" },

  { text: "User Research", color: "bg-lime-500", position: "bottom-[24%] left-[18%]" },
  { text: "Interviews", color: "bg-blue-500", position: "bottom-[24%] left-[27%] rotate-[16deg]" },
  { text: "User Journey", color: "bg-yellow-400", position: "bottom-[19%] left-[22%] rotate-[-6deg]" },
  { text: "Competitor Analysis", color: "bg-purple-600", position: "bottom-[13%] left-[18%] rotate-[15deg]" },

  { text: "Quality Assurance", color: "bg-yellow-400", position: "bottom-[25%] right-[28%] rotate-[42deg]" },
  { text: "Fixing Issues", color: "bg-yellow-600", position: "bottom-[26%] right-[24.6%] rotate-[19deg]" },
  { text: "Documentations", color: "bg-slate-400", position: "bottom-[28%] right-[19.5%] rotate-[35deg]" },
  { text: "Stay Touch", color: "bg-pink-500", position: "bottom-[16%] right-[22%] rotate-[45deg]" },
];

export default function OrbitUI() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Concentric Rings Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="absolute w-[1000px] h-[1000px] rounded-full"
          style={{
            background: `
              repeating-radial-gradient(
                circle at center,
                rgba(34,197,94,0.25) 0px,
                rgba(34,197,94,0.25) 2px,
                transparent 2px,
                transparent 120px
              )
            `,
          }}
        />
        {/* 🔥 Extra green glow INSIDE the first circle */}
        <div className="absolute w-[350px] h-[350px] rounded-full bg-green-500/40 blur-[60px]" />
      </div>

      {/* Vertical dotted grid lines */}
      <div className="absolute inset-0 grid grid-cols-12">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="border-r border-green-900 border-dotted opacity-30"
          />
        ))}
      </div>

      {/* Center green logo */}
      <div className="relative z-10 flex items-center justify-center">
        <Image
          src="/logo.svg" // 👉 your logo placed in /public/logo.svg
          alt="Logo"
          width={150}
          height={150}
          className="drop-shadow-[0_0_40px_rgba(34,197,94,0.9)]"
        />
      </div>

      {/* Floating Labels */}
      {labels.map((label, i) => (
        <span
          key={i}
          className={`absolute px-6 py-2 text-black rounded-full font-medium shadow-lg ${label.color} ${label.position}`}
        >
          {label.text}
        </span>
      ))}

      {/* Timeline labels (2 weeks / 3 weeks) */}
      <span className="absolute top-[16%] left-[23%] text-white/70 text-sm px-3 py-1 rounded-full border border-white/20 bg-black/30">
        2 weeks
      </span>

      <span className="absolute top-[9%] right-[28%] text-white/70 text-sm px-3 py-1 rounded-full border border-white/20 bg-black/30">
        3 weeks
      </span>

      <span className="absolute bottom-[30%] left-[21%] text-white/70 text-sm px-3 py-1 rounded-full border border-white/20 bg-black/30">
        3 weeks
      </span>

      <span className="absolute bottom-[38%] right-[25%] text-white/70 text-sm px-3 py-1 rounded-full border border-white/20 bg-black/30">
        2 weeks
      </span>
    </div>
  );
}