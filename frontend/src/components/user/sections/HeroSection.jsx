"use client";

import Image from "next/image";
import Link from "next/link";
import google from "../../../../public/assets/logo/google.png";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getHeroSection } from "@/components/api/api";

const SLIDE_DURATION = 5; 

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [heroItems, setHeroItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeroSections = async () => {
      try {
        const data = await getHeroSection();
        const filteredData = data
          .filter((item) => item.status === true)
          .sort((a, b) => a.rank - b.rank);
        setHeroItems(filteredData);
        setLoading(false);
      } catch (error) {
        console.error("Error loading hero sections:", error);
        setLoading(false);
      }
    };
    fetchHeroSections();
  }, []);

  useEffect(() => {
    if (heroItems.length > 0) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % heroItems.length);
      }, SLIDE_DURATION * 1000);

      return () => clearInterval(interval);
    }
  }, [heroItems]);

  if (loading) {
    return (
      <section className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </section>
    );
  }

  if (heroItems.length === 0) {
    return (
      <section className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
        <div className="text-white text-xl">No hero sections available</div>
      </section>
    );
  }

  const activeItem = heroItems[activeIndex];

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      <motion.div
        key={activeIndex}
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{
          duration: SLIDE_DURATION,
          ease: "easeOut",
        }}
      >
        <Image
          src={activeItem.image}
          alt={activeItem.title}
          fill
          priority
          unoptimized
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black" />
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-between ">
        <div className="flex justify-start items-center h-full container mx-auto ">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-8xl"
          >
            <h1 className="lg:text-7xl md:text-6xl  w-4xl font-bold text-white mb-6 ">
              {activeItem.title}
            </h1>
            <p className="text-lg text-white/80 mb-10">{activeItem.subtitle}</p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#976e49] text-white hover:text-black hover:bg-white rounded-full font-medium  transition"
            >
              {activeItem.button_text}{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </Link>
            <br />
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 mt-5 px-10 py-4 bg-[#f4f4f424] text-white border border-[#878787c1] rounded-full font-medium  transition"
            >
              <Image src={google} alt="google" className="h-6 w-[80%]" /> 4.8
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fillRule="evenodd"
                  d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
                  clipRule="evenodd"
                />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* BOTTOM FEATURES */}
        <div className="container mx-auto w-full px-6">
          <div className="flex ">
            <div className="w-[85%]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {heroItems.map((item, index) => (
                  <div key={item.id}>
                    <div className="text-white text-xl mb-2">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="h-[2px] w-full bg-white/30 overflow-hidden mb-4">
                      {activeIndex === index && (
                        <motion.div
                          key={activeIndex}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: SLIDE_DURATION,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left" }}
                          className="h-full bg-white"
                        />
                      )}
                    </div>

                    <div className="text-white text-2xl  font-bold mb-1">
                      {item.title}
                    </div>
                    <p className="text-white/70 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className=" text-white/80 text-9xl font-medium w-[15%] flex justify-end items-end">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="text-4xl text-white/40">
                / {String(heroItems.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
