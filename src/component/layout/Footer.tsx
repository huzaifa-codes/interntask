"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiGlobe } from "react-icons/fi";
import { FaDribbble, FaBehance } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { SiFramer } from "react-icons/si";

type LinkItem = { label: string; href: string; external?: boolean };

export default function AffiliateFooter() {
  // newsletter state + handler
  const [email, setEmail] = useState("");
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: call your API route
    console.log("subscribe:", email);
    setEmail("");
  }

  const companyLinks: LinkItem[] = [
    { label: "Pricing", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "Become an Affiliate", href: "#" },
    { label: "Projects", href: "#" },
  ];

  const socialLinks: LinkItem[] = [
    { label: "Behance", href: "#", external: true },
    { label: "Dribbble", href: "#", external: true },
    { label: "Twitter/X", href: "#", external: true },
  ];

  return (
    <footer className="bg-[#F3F5F7]">
      <div className="mx-auto max-w-[1650px] px-6 py-12 sm:px-8 lg:py-10">
        {/* Promo Card */}
        <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] md:p-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 ">
            {/* Left copy */}
            <div className="mt-8">
              <p className="text-[19px] font-medium text-zinc-500 ">Become an Affiliate</p>
              <h2 className="mt-5   text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        Join our Affiliate Program
              </h2>
              <p className="mt-4 max-w-xl text-[20px] leading-7 text-zinc-800">
                Earn up to <span className="font-bold">$200</span> with our generous <span className="font-bold">40%</span> commission for every sale you
                drive with your referral link.
              </p>

              <Link
                href="#"
                className="group mt-10 inline-flex items-center justify-between gap-3 rounded-full bg-zinc-900 px-8 py-4 text-[17px]  font-medium text-white shadow-sm transition hover:translate-y-[-1px]"
              >
                Become an affiliate
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 transition group-hover:bg-white/20">
                  <FiArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>

            <div className="relative mx-auto aspect-[1.25/1] w-full max-w-[500px]">
              <div className="absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-zinc-200" />
                <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-zinc-200/80" />
                <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-zinc-200/60" />
              </div>

              {/* Center mark */}
              <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-zinc-900 text-white">
                <SiFramer className="h-6 w-6" />
              </div>

              <div className="absolute left-[9%] top-[14%] h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <img src="https://i.pravatar.cc/100?img=1" alt="Avatar" className="h-full w-full object-cover" />
              </div>
              <div className="absolute right-[12%] top-[8%] h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <img src="https://i.pravatar.cc/100?img=3" alt="Avatar" className="h-full w-full object-cover" />
              </div>
              <div className="absolute right-[6%] top-1/2 h-10 w-10 -translate-y-1/2 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <img src="https://i.pravatar.cc/100?img=5" alt="Avatar" className="h-full w-full object-cover" />
              </div>
              <div className="absolute left-1/2 bottom-[-10px] h-10 w-10 -translate-x-1/2 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <img src="https://i.pravatar.cc/100?img=8" alt="Avatar" className="h-full w-full object-cover" />
              </div>
              <div className="absolute left-[60%] top-[34%] h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <img src="https://i.pravatar.cc/100?img=9" alt="Avatar" className="h-full w-full object-cover" />
              </div>
              <div className="absolute left-[36%] top-[10%] h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <img src="https://i.pravatar.cc/100?img=11" alt="Avatar" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>

          {/* Soft shadow under card */}
          <div className="pointer-events-none absolute inset-x-8 -bottom-10 h-10 rounded-3xl bg-black/5 blur-xl" />
        </div>

        <div className="flex justify-between mt-32">
          {/* Brand */}
          <div className="sm:col-span-4">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl border border-zinc-300 bg-white">
                <SiFramer className="h-5 w-5 text-zinc-700" />
              </div>
              <span className="text-[23px] font-semibold text-zinc-800">Square <span className="text-zinc-500">UI</span></span>
            </div>
            <p className="mt-3  text-xl text-zinc-700">
              The most Powerful Figma UI Kit & Design <br/> System for designers.
            </p>
          </div>

       <div className="flex gap-[100px]">
           <div className="sm:col-span-3">
            <h4 className="text-[24px]  font-semibold text-black">Company</h4>
            <ul className="mt-6 space-y-4">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1.5   text-[21px] transition text-zinc-700"
                  >
                    {l.label}
                     <FiArrowUpRight className="h-6 w-6 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          <div className="sm:col-span-3">
            <h4 className="text-[24px] font-semibold text-black">Socials</h4>
            <ul className="mt-6 space-y-3">
              {socialLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1.5   text-[21px] text-zinc-700"
                  >
                    {l.label}
                    <FiArrowUpRight className="h-6 w-6 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
       </div>

          {/* Newsletter (inline form) */}
          <div className="sm:col-span-2">
            <h4 className="text-xl font-semibold text-zinc-800">Newsletter</h4>
            <p className="mt-4 text-[21px] text-zinc-600">
              Receive product updates news, exclusive <br/> discounts and early access.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-5 flex items-center gap-2 rounded-full bg-white p-2 pl-4 shadow-sm ring-1 ring-zinc-200 focus-within:ring-zinc-300"
            >
            
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
                placeholder="@  Enter your email..."
                className="peer w-full bg-transparent text-sm outline-none placeholder:text-zinc-400 placeholder:text-[19px]"
                required
              />
              <button
                type="submit"
                className="grid h-11 w-20    place-items-center rounded-full bg-zinc-900 text-white transition hover:bg-black"
                aria-label="Subscribe"
              >
                <FiArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
        <div className=" flex flex-col gap-4  mt-16 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-[17px] text-zinc-600">
            © {new Date().getFullYear()} SquareUi — All rights reserved • Made with SquareUi
          </div>

          <div className="flex items-center gap-4 text-zinc-500">
            <span className="text-[16px]">Built in Framer</span>
            <FiGlobe className="h-6 w-6" />
            <FaDribbble className="h-6 w-6" />
            <FaBehance className="h-6 w-6" />
          </div>
        </div>
      </div>
    </footer>
  );
}