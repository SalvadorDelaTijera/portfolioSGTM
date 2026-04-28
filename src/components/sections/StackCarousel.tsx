"use client";

import { stack } from "@/data/stack";

export default function StackCarousel() {
  return (
    <section className="py-6 overflow-hidden border-y border-yellow-400">
      <div className="max-w-6xl mx-auto">

        {/* 🔥 Carousel */}
        <div className="relative">
          <div className="flex gap-16 w-max animate-scroll items-center hover:[animation-play-state:paused]">

            {[...stack, ...stack].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-3 opacity-90 hover:opacity-100 transition"
                >
                  <Icon
                    size={46}
                    style={{
                      color:
                        item.name === "Next.js" || item.name === "Express"
                          ? "#fff"
                          : item.c1,
                    }}
                  />

                  <span className="text-white text-sm font-medium whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}