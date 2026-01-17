"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import quote from "../../../../public/assets/icon/icon-park-outline_quote.png";
import { getSiteSettings } from "@/components/api/api";

const Owner = () => {
  const [chairmanMessage, setChairmanMessage] = useState(null);
  const [ownerImage, setOwnerImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchOwnerData = async () => {
      try {
        const data = await getSiteSettings();
        // Find all relevant data from the API response
        const message = data.find((item) => item.key === "chairman-message");
        const imageData = data.find((item) => item.key === "owner-image");
        const storyPage = data.find((item) => item.key === "story-page");
        const storyPhoto = data.find((item) => item.key === "story-photo");

        setChairmanMessage(message);
        setOwnerImage(imageData);
        // You can also store storyPage and storyPhoto if needed for other parts
      } catch (error) {
        console.error("Failed to fetch owner data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOwnerData();
  }, []);

  // Construct full image URL if needed
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `http://127.0.0.1:8000${imagePath}`;
  };

  const handleImageError = () => {
    setImageError(true);
  };

  if (loading) {
    return (
      <div className="bg-[#1C1C1C] p-10">
        <section className="max-w-[1602px] mx-auto flex flex-wrap bg-[#1C1C1C]">
          <div className="w-full h-[600px] flex items-center justify-center">
            <div className="animate-pulse text-white text-xl">Loading...</div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#1C1C1C] p-10">
      <section className="max-w-[1602px] mx-auto flex flex-wrap bg-[#1C1C1C] shadow-2xl">
        {/* LEFT IMAGE SECTION */}
        <div
          className="
          w-full lg:w-[50.82%] relative
          [clip-path:polygon(0%_0%,100%_0%,100%_100%,78%_100%,0%_80%)]
          lg:[clip-path:polygon(0%_0%,100%_0%,100%_27%,78%_100%,0%_100%)]
          group
        "
        >
          <div className="relative w-full h-full pb-[81%] overflow-hidden">
            <div
              className="absolute inset-0 will-change-transform transition-transform duration-700 group-hover:scale-105"
              style={{
                transform: "translateY(-0.4%) scale(1.075)",
              }}
            >
              <Image
                src={getImageUrl(ownerImage?.image)}
                alt="Investo Leadership"
                fill
                priority
                unoptimized
                className="object-cover"
                sizes="(max-width: 992px) 100vw, 70vw"
                onError={handleImageError}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/50"></div>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div
          className="
          w-full lg:w-[49.18%]
          px-6 py-10 xl:px-16 xl:py-20
          flex items-center bg-white
          [clip-path:polygon(74%_0%,100%_5%,100%_100%,0%_100%,0%_0%)]
          lg:[clip-path:polygon(8%_0%,100%_0%,100%_100%,0%_100%,0%_27%)]
          relative
        "
        >
          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
            <div className="absolute inset-0 border-2 border-[#AB7952] rounded-full"></div>
            <div className="absolute inset-4 border border-[#AB7952] rounded-full"></div>
          </div>

          <div className="max-w-[594px] ml-auto text-black text-right relative z-10">
            {/* Subtitle */}
            <div className="mb-8">
              <p className="text-sm tracking-widest text-[#AB7952] font-semibold mb-2 uppercase">
                Welcome Message
              </p>
              <div className="w-16 h-0.5 bg-gradient-to-r from-[#AB7952] to-transparent ml-auto"></div>
            </div>

            {/* Quote Icon */}
            <div className="relative w-[35px] h-[26px] lg:w-[40px] lg:h-[40px] mb-8 ml-auto">
              <Image src={quote} alt="Quote" fill className="h-20 opacity-80" />
            </div>

            {/* Main Text */}
            <div className="mb-12">
              <div
                className="font-primary text-[22px] md:text-[24px] lg:text-[26px] 2xl:text-[28px] leading-[1.4] font-medium tracking-[-0.02em] text-gray-800"
                dangerouslySetInnerHTML={{
                  __html: chairmanMessage?.description,
                }}
              />
            </div>

            {/* Signature */}
            <div className="max-w-[364px] ml-auto border-t border-gray-200 pt-8">
              <div className="text-[18px] md:text-[20px] 2xl:text-[24px] font-bold tracking-[-0.02em] mb-2 text-gray-900">
                {chairmanMessage?.title}
              </div>
              <div className="text-[16px] text-[#868686] tracking-[-0.02em] font-medium">
                {ownerImage?.title}
              </div>

              {/* Decorative signature line */}
              <div className="mt-4 w-24 h-px bg-gradient-to-r from-[#AB7952] to-transparent ml-auto"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Owner;
