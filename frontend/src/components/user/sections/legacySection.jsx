"use client";

import Image from "next/image";
import legacys from "../../../../public/assets/legacys.png";
import { useEffect, useState } from "react";
import { getSiteSettings } from "@/components/api/api";

export default function LegacySection() {
  const [storyData, setStoryData] = useState(null);
  const [storyImage, setStoryImage] = useState(null);
  const [storySubtitle, setStorySubtitle] = useState(null);
  const [stats, setStats] = useState({
    yearsExperience: null,
    assetsManaged: null,
  });
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchLegacy = async () => {
      try {
        const data = await getSiteSettings();
        // Find the story page data and story photo
        const storyPage = data.find((item) => item.key === "story-page");
        const storyPhoto = data.find((item) => item.key === "story-photo");
        const subtitle = data.find((item) => item.key === "story-subtitle");
        const yearsExp = data.find((item) => item.key === "years-experience");
        const assets = data.find((item) => item.key === "assets-managed");

        setStoryData(storyPage);
        setStoryImage(storyPhoto);
        setStorySubtitle(subtitle);
        setStats({
          yearsExperience: yearsExp,
          assetsManaged: assets,
        });
      } catch (error) {
        console.error("Failed to fetch legacy data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLegacy();
  }, []);

  const handleImageError = () => {
    setImageError(true);
  };

  if (loading) {
    return (
      <section className="relative bg-black text-white py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center">
          <div className="animate-pulse text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-black text-white py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* LEFT – IMAGE & HEADLINE */}
          <div className="relative order-2 lg:order-1">
            {/* Image Container */}
            <div className="relative w-full h-[400px] lg:h-[500px] overflow-hidden rounded-2xl shadow-2xl mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent z-10 rounded-2xl"></div>
              <Image
                src={imageError ? legacys : storyImage?.image || legacys}
                alt="Investo Legacy"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                onError={handleImageError}
                priority
                unoptimized
              />

              {/* Floating Badge */}
              <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                <span className="text-white text-sm font-medium">
                  Since {storyData?.name || "1978"}
                </span>
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-white">
                {storyImage?.title || "Trusted Investments. Backed by Legacy."}
              </h2>

              {/* Decorative Line */}
              <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full"></div>
            </div>
          </div>

          {/* RIGHT – CONTENT */}
          <div className="relative order-1 lg:order-2">
            {/* Big Year Display */}
            <div className="relative mb-8">
              <div className="text-[120px] lg:text-[180px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/10 to-white/5 leading-none select-none">
                {storyData?.name || "1978"}
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-400 rounded-full opacity-60 animate-pulse"></div>
              <div
                className="absolute top-8 -right-8 w-4 h-4 bg-yellow-400 rounded-full opacity-40 animate-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
            </div>

            {/* Subtitle */}
            <div className="mb-8">
              <p className="text-orange-400 uppercase tracking-widest text-sm font-semibold mb-2">
                {storySubtitle?.name || "The Investo Story"}
              </p>
              <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
                {storyData?.title || "The Investo Story at a Glance"}
              </h3>
            </div>

            {/* Description Content */}
            <div className="space-y-6">
              <div
                className="text-white/80 text-base leading-relaxed max-w-xl prose prose-invert prose-lg"
                dangerouslySetInnerHTML={{
                  __html:
                    storyData?.description || "<p>Loading story content...</p>",
                }}
              />

              {/* Stats or Key Points */}
              <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-white/10">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">
                    {stats.yearsExperience?.name || "45+"}
                  </div>
                  <div className="text-sm text-white/60">
                    {stats.yearsExperience?.title || "Years Experience"}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">
                    {stats.assetsManaged?.name || "$2.5B+"}
                  </div>
                  <div className="text-sm text-white/60">
                    {stats.assetsManaged?.title || "Assets Managed"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
