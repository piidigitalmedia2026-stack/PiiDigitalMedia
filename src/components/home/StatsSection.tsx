"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";

const STATS = [
  {
    value: 7,
    suffix: "+",
    label: "Partner Campuses",
    desc: "Schools & colleges managed across Hyderabad.",
    image: "/cmr-school-kompally.jpg",
    alt: "CMR School Kompally campus",
  },
  {
    value: 100,
    suffix: "%",
    label: "Verified Content",
    desc: "Every date, photo, and circular approved first.",
    image: "/malla-reddy-school-medchal.jpg",
    alt: "Malla Reddy School Medchal campus",
  },
  {
    value: 8,
    suffix: "-Mo",
    label: "Admission Engine",
    desc: "Structured campaigns from awareness to enrolment.",
    image: "/wellspire-international-school.jpg",
    alt: "Wellspire International School campus",
  },
  {
    value: 24,
    suffix: "h",
    label: "Creative Turnaround",
    desc: "Fast delivery for campus events and achievements.",
    image: "/cmrec-building.jpg",
    alt: "CMR Engineering College campus",
  },
];

function AnimatedNumber({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setCount(start);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div className="font-heading text-4xl sm:text-5xl font-black text-white tracking-tight flex items-baseline">
      <span>{count}</span>
      <span className="text-blue-400 text-2xl sm:text-3xl font-extrabold ml-0.5">
        {suffix}
      </span>
    </div>
  );
}

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle scroll-driven image scale & vertical drift (parallax on desktop)
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1]);
  const evenY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const oddY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <section
      ref={sectionRef}
      className="section-padding w-full bg-[#000000] border-b border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Clean Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-xl">
            Institutional Discipline in{" "}
            <span className="font-serif italic font-normal text-slate-300">
              Numbers.
            </span>
          </h2>
          <p className="text-base sm:text-lg font-medium text-zinc-400 max-w-md leading-relaxed">
            Clear operating metrics built for school leadership transparency.
          </p>
        </div>

        {/* 4 Premium Image + Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              style={isDesktop ? { y: idx % 2 === 0 ? evenY : oddY } : undefined}
              className="group rounded-3xl bg-[#0b0b0e] border border-white/[0.08] hover:border-white/[0.24] overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
            >
              {/* Scroll-Animated Clear Campus Image */}
              <div className="relative h-44 w-full overflow-hidden bg-zinc-900">
                <motion.div
                  style={{ scale: imageScale }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={stat.image}
                    alt={stat.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>
              </div>

              {/* Clean Stat Content */}
              <div className="p-6 flex flex-col gap-2.5">
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  inView={inView}
                />
                <h3 className="font-heading text-lg font-bold text-white">
                  {stat.label}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
