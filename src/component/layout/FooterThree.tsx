  "use client";

  import Link from "next/link";
  import * as React from "react";
  import { FaInstagram, FaTwitter, FaFacebookF, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import HeroPaynance from "../widget/Heroprance";

  type Column = {
    title: string;
    links: { label: string; href: string }[];
  };

  const columns: Column[] = [
    {
      title: "INFO",
      links: [
        { label: "About us", href: "#" },
        { label: "Features", href: "#" },
        { label: "Company", href: "#" },
        { label: "FAQ", href: "#" },
      ],
    },
    {
      title: "PAYNANCE",
      links: [
        { label: "Card", href: "#" },
        { label: "Payment", href: "#" },
        { label: "Pricing", href: "#" },
      ],
    },
    {
      title: "PRODUCT",
      links: [
        { label: "Personal", href: "#" },
        { label: "Business", href: "#" },
        { label: "Invoice", href: "#" },
      ],
    },
    {
      title: "RESOURCES",
      links: [
        { label: "Help & Support", href: "#" },
        { label: "Feedback", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Functions", href: "#" },
      ],
    },
  ];

  export default function FooterPaynance() {
    return (

      <footer className="relative bg-[#0B0D13] text-white">
            <HeroPaynance/>
        <div className="relative p-7 py-14 sm:px-16">
        
          {/* Right curved pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] md:block"
            style={{
              background:
                "repeating-radial-gradient(circle at 100% 0%, rgba(255,255,255,0.06) 0 1px, transparent 1px 18px)",
              maskImage:
                "linear-gradient(to left, black 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0) 85%)",
              WebkitMaskImage:
                "linear-gradient(to left, black 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0) 85%)",
            }}
          />

          {/* Columns + contact */}
          <div className="flex justify-between ">
        <div className="flex gap-[170px]">
              {columns.map((col) => (
              <div key={col.title} className="space-y-4">
                <h3 className="text-[17px] font-semibold tracking-widest text-zinc-300">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[18px] text-zinc-400 transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

        </div>
            <div className="relative flex flex-col items-start justify-between md:items-end">
              <div className="hidden md:block">
                {/* Placeholder emblem circle */}
                <div className="h-16 w-16 rounded-full bg-white/20" />
              </div>
              <div className="mt-2 space-y-3 text-right md:mt-auto">
                <p className="flex items-center justify-start gap-2 text-lg text-zinc-300 md:justify-end">
                  <FaPhoneAlt className="text-zinc-400 " />
                  +62 891 0867 8827
                </p>
                <p className="flex items-center justify-start gap-2 text-lg text-zinc-300 md:justify-end">
                  <FaEnvelope className="text-zinc-400" />
                  hello@paynance.com
                </p>
              </div>
            </div>
          </div>

          {/* Social + policies */}
          <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {/* Socials */}
            <div className="flex items-center gap-3">
              <SocialIcon ariaLabel="Instagram" href="#">
                <FaInstagram />
              </SocialIcon>
              <SocialIcon ariaLabel="Twitter" href="#">
                <FaTwitter />
              </SocialIcon>
              <SocialIcon ariaLabel="Facebook" href="#">
                <FaFacebookF />
              </SocialIcon>
            </div>

            {/* Policies */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <Link href="#" className="text-zinc-400 hover:text-white">
                Cookie Policy
              </Link>
              <Link href="#" className="text-zinc-400 hover:text-white">
                Privacy Policy
              </Link>
              <Link href="#" className="text-zinc-400 hover:text-white">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  /* SocialIcon wrapper */
  function SocialIcon({
    href,
    ariaLabel,
    children,
  }: {
    href: string;
    ariaLabel: string;
    children: React.ReactNode;
  }) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition hover:text-white hover:ring-white/20 text-lg"
      >
        {children}
      </Link>
    );
  }
