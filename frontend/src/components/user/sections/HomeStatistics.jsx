"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Icons - comprehensive mapping for dynamic backend data
import {
  Users,
  Calendar,
  Layers,
  Building2,
  TrendingUp,
  DollarSign,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Award,
  Star,
  Heart,
  Shield,
  Zap,
  Globe,
  Home,
  Briefcase,
} from "lucide-react";

// API
import { getHomeStatistics } from "@/components/api/api";

const getIconComponent = (iconName) => {
  const icons = {
    Users: <Users size={42} />,
    Calendar: <Calendar size={42} />,
    Layers: <Layers size={42} />,
    Building2: <Building2 size={42} />,
    TrendingUp: <TrendingUp size={42} />,
    DollarSign: <DollarSign size={42} />,
    BarChart3: <BarChart3 size={42} />,
    PieChart: <PieChart size={42} />,
    Activity: <Activity size={42} />,
    Target: <Target size={42} />,
    Award: <Award size={42} />,
    Star: <Star size={42} />,
    Heart: <Heart size={42} />,
    Shield: <Shield size={42} />,
    Zap: <Zap size={42} />,
    Globe: <Globe size={42} />,
    Home: <Home size={42} />,
    Briefcase: <Briefcase size={42} />,
  };

  return icons[iconName] || <Users size={42} />;
};

export default function HomeStatistics() {
  const sectionRef = useRef(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const bgY = "0%"; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await getHomeStatistics();
        if (result && result.length > 0) {
          setData(result[0]);
        }
      } catch (err) {
        console.error("Error fetching home statistics:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <section className="relative py-20 lg:py-28 3xl:py-32 overflow-hidden bg-black">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-white text-lg">Loading...</div>
        </div>
      </section>
    );
  }

  // Show error state
  if (error || !data) {
    return (
      <section className="relative py-20 lg:py-28 3xl:py-32 overflow-hidden bg-black">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-white text-lg">
            {error ? `Error: ${error}` : "No data available"}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-28 3xl:py-32 overflow-hidden bg-black"
    >
      {/* ================= Background ================= */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-110">
        <Image
          src={data.background_image}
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
          {data.title}
        </motion.h2>

        {/* ================= Stats ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
          {data.stats.map((stat, index) => (
            <Stat
              key={index}
              icon={getIconComponent(stat.icon)}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* ================= Features ================= */}
        <div className="flex justify-center gap-8 lg:gap-20 text-sm lg:text-xl font-semibold">
          {data.features.map((item, i) => (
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
