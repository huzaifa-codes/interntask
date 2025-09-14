"use client";

import React from "react";

export default function HeroPaynance() {
  return (
    <section className="relative  overflow-hidden text-white bg-black">

     <div className="py-14 flex flex-col items-center justify-center ">
   <div className="absolute w-[1660px] h-[760px] bottom-[-300px] 
                rounded-t-full border-t-[1px] border-white/40
                bg-gradient-to-t from-white/10 to-transparent
                shadow-[0_-20px_80px_-10px_rgba(255,255,255,0.2)]
                z-0">
</div>



      <button
        className="relative z-10 mt-10 top-14 rounded-full 
                   bg-gradient-to-r from-red-600 to-orange-500 
                   px-12 py-3 text-sm font-medium text-white shadow-lg
                   hover:scale-105 transition"
      >
        Contact Us
      </button>

      {/* PAYNANCE Heading */}
      <h1
        className="relative z-10 text-[18vw] font-extrabold
                   bg-gradient-to-b from-gray-100 to-gray-600
                   text-transparent bg-clip-text leading-[0.9] tracking-tight
                   top-24"
      >
        PAYNANCE
      </h1>
     </div>
    </section>
  );
}
