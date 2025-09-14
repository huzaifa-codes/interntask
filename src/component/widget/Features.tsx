"use client"

import { Card, CardContent } from "@/component/shared/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/component/shared/ui/avatar"

const features = [
  {
    id: 1,
    title: "Fuel Your Growth",
    description: "Empower your business to thrive with our tailored web design solutions.",
    type: "growth",
  },
  {
    id: 2,
    title: "98% Client Success Rate",
    description: "Join a community of satisfied clients benefiting from our proven excellence.",
    type: "gauge",
  },
  {
    id: 3,
    title: "Lead the Way",
    description: "Stay ahead with innovative web designs crafted by Arise.",
    type: "bar",
  },
]

export default function KeyFeatures() {
  return (
    <section className="min-h-screen bg-[#050510] text-white px-6 py-20 flex flex-col items-center space-y-16">
      
      {/* ===== Header ===== */}
      <div className="text-center space-y-4 flex flex-col items-center gap-2">
        <div className="text-sm text-white/70 flex items-center justify-center uppercase bg-[#111122] w-[120px] py-1 rounded-full mx-auto">
          Feature
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold">Key Features Overview</h1>
        <p className="text-neutral-400 text-[24px] tracking-wide leading-relaxed max-w-2xl">
          Explore the comprehensive features that set Arise apart <br /> in web design excellence.
        </p>
      </div>

      {/* ===== Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl w-full">
        {features.map((feature) => (
          <Card 
            key={feature.id} 
            className="bg-gradient-to-b from-[#12122A] to-[#0A0A18] border border-[#1F1F38] rounded-3xl shadow-lg relative overflow-hidden h-[500px] hover:shadow-[0_0_50px_#5A5AFF44] transition duration-300 flex flex-col"
          >
            <CardContent className="p-6 relative z-10 flex-1 flex flex-col justify-between">
              {/* Subtle Grid BG */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:18px_18px] opacity-10 pointer-events-none" />

              {/* ===== Chart Area ===== */}
              <div className="flex items-center justify-center w-full flex-1">
                {feature.type === "growth" && (
                  <div className="relative w-full h-48 flex items-end">
                    <svg viewBox="0 0 300 120" className="w-full h-full">
                      <path
                        d="M 0 100 C 50 60, 100 40, 150 80 C 200 120, 250 60, 300 40"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="3"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#5A5AFF" />
                          <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                      </defs>
                      <circle cx="60" cy="70" r="6" fill="#5A5AFF" />
                    </svg>
                  </div>
                )}

                {feature.type === "gauge" && (
                  <div className="relative w-40 h-40">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-800 to-blue-400 opacity-20" />
                    <div className="absolute inset-2 rounded-full bg-[#050510]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-bold text-blue-400">98%</span>
                    </div>
                  </div>
                )}

                {feature.type === "bar" && (
                  <div className="relative w-full h-48 flex items-end justify-center gap-3">
                    {[40, 60, 100, 60, 40].map((h, i) => (
                      <div
                        key={i}
                        className={`w-6 rounded-md bg-gradient-to-t ${
                          i === 2
                            ? "from-blue-500 to-blue-300"
                            : "from-blue-900 to-blue-600"
                        }`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Avatars only for gauge */}
              {feature.type === "gauge" && (
                <div className="flex mt-4 justify-center space-x-2">
                  {["/avatars/1.png", "/avatars/2.png", "/avatars/3.png", "/avatars/4.png"].map(
                    (src, i) => (
                      <Avatar key={i} className="w-8 h-8 border-2 border-[#0F0F1B]">
                        <AvatarImage src={src} alt="user" />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                    )
                  )}
                </div>
              )}

              {/* ===== Text Section ===== */}
              <div className="text-center mt-6">
                <h3 className="text-2xl font-semibold text-white min-h-[56px] flex items-center justify-center">
                  {feature.title}
                </h3>
                <p className="text-white/60 mt-3 text-[16px] px-4">
                  {feature.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}


