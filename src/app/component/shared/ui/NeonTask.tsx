"use client";

import React from "react";
import { Card, CardContent } from "@/app/component/shared/ui/";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    id: 1,
    title: "Fuel Your Growth",
    desc: "Empower your business to thrive with our tailored web design solutions.",
    chart: "/growth-chart.svg", // replace with your SVG/illustration
  },
  {
    id: 2,
    title: "98% Client Success Rate",
    desc: "Join a community of satisfied clients benefiting from our proven excellence.",
    chart: "/success-gauge.svg", // replace with your SVG/illustration
    avatars: [
      "/avatar1.png",
      "/avatar2.png",
      "/avatar3.png",
      "/avatar4.png",
    ],
  },
  {
    id: 3,
    label: "Be The First",
    title: "Lead the Way",
    desc: "Stay ahead with innovative web designs crafted by Arise.",
    chart: "/bar-graph.svg", // replace with your SVG/illustration
  },
];

export default function KeyFeatures() {
  return (
    <section className="relative w-full bg-[#070a12] py-20 px-6 md:px-16">
      {/* Background stars / gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(40,70,200,0.2),transparent_70%)]" />
      <div className="absolute inset-0 pointer-events-none [background-image:radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:40px_40px]" />

      {/* Header */}
      <div className="relative z-10 text-center max-w-3xl mx-auto mb-16">
        <span className="inline-block px-4 py-1 text-sm text-blue-300 bg-blue-900/30 rounded-full border border-blue-500/20 mb-4">
          Feature
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Key Features Overview
        </h2>
        <p className="text-slate-400">
          Explore the comprehensive features that set Arise apart in web design
          excellence.
        </p>
      </div>

      {/* Feature cards */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {features.map((f, idx) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
          >
            <Card className="relative h-full bg-gradient-to-b from-[#0d1220] to-[#0b0f1a] border border-slate-700/50 rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.5)] overflow-hidden">
              <CardContent className="p-6 flex flex-col items-center text-center">
                {/* Optional label */}
                {f.label && (
                  <span className="absolute top-4 left-4 text-xs font-medium text-slate-300 bg-white/10 px-3 py-1 rounded-full">
                    {f.label}
                  </span>
                )}

                {/* Chart / Illustration */}
                <div className="mb-6">
                  <Image
                    src={f.chart}
                    alt={f.title}
                    width={160}
                    height={120}
                    className="mx-auto"
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
                  {f.title}
                </h3>
                <p className="text-slate-400 text-sm">{f.desc}</p>

                {/* Avatars for success rate card */}
                {f.avatars && (
                  <div className="flex justify-center mt-4 space-x-[-8px]">
                    {f.avatars.map((src, i) => (
                      <Image
                        key={i}
                        src={src}
                        alt="client avatar"
                        width={36}
                        height={36}
                        className="rounded-full border-2 border-[#070a12]"
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
