"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Icons (example – you can change)
import { Users, Calendar, Layers, Building2 } from "lucide-react";

// Local image
import bgImage from "../../../../public/assets/statics.png";

export default function HomeStatistics() {
  const sectionRef = useRef(null);

  // Parallax scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-28 3xl:py-32 overflow-hidden bg-black"
    >
      {/* ================= Background ================= */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-110">
        <Image
          src={bgImage}
          alt="Statistics background"
          fill
          priority
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      {/* ================= Content ================= */}
      <div className="relative z-10 mx-auto max-w-[1684px] px-4 text-white">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center font-bold text-3xl lg:text-5xl 3xl:text-6xl mb-20"
        >
          Key Statistics at a Glance
        </motion.h2>

        {/* ================= Stats ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
          <Stat
            icon={<Users size={42} />}
            value={250}
            suffix="+"
            label="Loyal Investors"
          />
          <Stat
            icon={<Calendar size={42} />}
            value={47}
            label="Years of Legacy"
          />
          <Stat icon={<Layers size={42} />} value={7} label="Ventures" />
          <Stat
            icon={<Building2 size={42} />}
            value={122}
            suffix="M+"
            label="Property Projects"
          />
        </div>

        {/* ================= Features ================= */}
        <div className="flex justify-center gap-8 lg:gap-20 text-sm lg:text-xl font-semibold">
          {[
            "Competitive Returns",
            "Asset Backed",
            "Diversified Investments",
          ].map((item, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative pl-6"
            >
              <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#B9723A]" />
              {item}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Counter Component ================= */

function Stat({ icon, value, label, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const startTime = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      setCount(Math.floor(progress * value));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center border-b border-white/30 pb-6 lg:border-b-0"
    >
      {/* Icon */}
      <div className="mb-4 flex justify-center text-[#B9723A]">{icon}</div>

      {/* Number */}
      <div className="text-3xl lg:text-8xl 3xl:text-7xl font-bold mb-3">
        {count}
        {suffix}
      </div>

      {/* Label */}
      <p className="text-sm lg:text-xl font-semibold">{label}</p>
    </motion.div>
  );
}
