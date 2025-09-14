"use client";

import React from "react";
import Link from "next/link";
import { FaXTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa6";

const footerLinks = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "Changelog"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Tutorials", "Blog", "Support"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Contact", "Partners"],
  },
];

export default function Hero() {
  return (
    <div>
      <footer>
{/* <section className="relative max-w-[1850px] h-[400px] mx-auto isolate overflow-hidden rounded-2xl bg-black">
  {/* Rotated gradient container */}
  {/* <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
    <div className="w-full h-full  rotate-[0deg]">
      <div className="w-full h-full bg-[radial-gradient(ellipse_120%_80%_at_top,_rgba(255,255,255,0.9),_transparent_60%)]"></div>
    </div>
  </div> */}

  {/* Content */}
  {/* <div className="relative z-10 mx-auto max-w-4xl px-6 text-center py-16">
    <h1 className="text-2xl sm:text-5xl font-bold tracking-tight text-white">
      Ready to transform your data?
    </h1>

    <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
      Join thousands of data‑driven professionals who are creating beautiful
      visualizations in minutes.
    </p>

    <div className="mt-8 sm:mt-10">
      <button className="inline-flex items-center justify-center rounded-[12px] bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-[0_8px_24px_rgba(0,0,0,0.35)] ring-1 ring-white/30 transition-transform hover:-translate-y-0.5">
        Start for free
      </button>
    </div>
  </div>
</section>
  */}
<div className="relative w-full h-[600px]  rounded-b-[60px]  bg-black overflow-hidden">

  {/* Background shape */}
  <div className="absolute w-[2100px] top-20 z-0 h-[700px] 
       left-1/2 -translate-x-1/2
       rounded-t-full border-t border-transparent
       bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.15)_0%,transparent_70%)]
       shadow-[0_-400px_700px_100px_white]
       blur-3xl">
  </div>

  {/* Overlay content */}
  <div className="absolute top-[15%] left-1/2 -translate-x-1/2 text-center z-10 text-white">
    <h1 className="text-5xl font-bold">Ready to transform your data?</h1>
    <p className="text-white/30 mt-8 text-[27px] font-sans">
      Join thousands of data-driven professionals who are creating <br/> beautiful visualizations in minutes.
    </p>
    <button className="mt-8 px-8 py-3 bg-white text-black rounded-lg text-xl font-semibold">
      Start for free
    </button>
  </div>

</div>


        <footer className="relative bg-background text-foreground py-24">
          <div className="max-w-[1500px] mx-auto border-2 border-slate-100 rounded-3xl shadow-2xl shadow-slate-200 bg-white p-28">
            <div className="flex flex-col lg:flex-row justify-between gap-12">
              {/* Brand Section */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight">Graphy</h2>
                <p className="text-secondary text-lg">
                  Graphy empowers teams to transform raw data into clear, compelling <br />
                  visuals — making insights easier to share, understand, and act on.
                </p>
                <div className="flex space-x-5 text-xl">
                  <Link href="#" className="hover:text-primary transition-colors"><FaXTwitter /></Link>
                  <Link href="#" className="hover:text-primary transition-colors"><FaInstagram /></Link>
                  <Link href="#" className="hover:text-primary transition-colors"><FaLinkedin /></Link>
                  <Link href="#" className="hover:text-primary transition-colors"><FaGithub /></Link>
                </div>
              </div>

              {/* Dynamic Links Section */}
              <div className="flex flex-wrap gap-20">
                {footerLinks.map((section, index) => (
                  <div key={index}>
                    <h3 className="text-xl font-semibold mb-5 text-foreground">{section.title}</h3>
                    <ul className="space-y-3 text-secondary">
                      {section.links.map((item, idx) => (
                        <li key={idx}>
                          <Link href="#" className="hover:text-primary text-lg">
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-border mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-lg text-secondary space-y-4 md:space-y-0">
              <p>© 2025 Graphy. All rights reserved.</p>
              <div className="flex space-x-6">
                <Link href="#" className="underline">Privacy Policy</Link>
                <Link href="#" className="underline">Terms of Service</Link>
                <Link href="#" className="underline">Cookies Settings</Link>
              </div>
            </div>
          </div>
        </footer>
      </footer>

      {/* Heading Text Section */}
      <div className="relative overflow-hidden text-center text-white bg-white">
        <h1
          className="relative z-10 text-[23vw] font-extrabold
          bg-gradient-to-b from-gray-300 to-white
          text-transparent bg-clip-text
          leading-[0.9] tracking-tight top-32"
        >
          GRAPHY
        </h1>
      </div>
    </div>
  );
}
