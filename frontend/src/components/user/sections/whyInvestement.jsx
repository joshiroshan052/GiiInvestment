"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getUniqueSection } from "@/components/api/api";

export default function WhyInvesto() {
  const [uniqueData, setUniqueData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUnique = async () => {
      try {
        const data = await getUniqueSection();
        if (data && data.length > 0) {
          setUniqueData(data[0]);
        }
      } catch (error) {
        console.error("Error getting data: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUnique();
  }, []);

  if (loading) {
    return (
      <section className="relative w-full bg-gray py-16 lg:py-24 bg-[#EDEDED]">
        <div className="mx-auto max-w-[1684px] px-4 flex items-center justify-center">
          <div className="animate-pulse text-gray-500">Loading...</div>
        </div>
      </section>
    );
  }

  if (!uniqueData) {
    return null;
  }

  const formatDescription = (description) => {
    if (!description) return [];
    return description.split("\r\n").filter((line) => line.trim() !== "");
  };

  const descriptionParagraphs = formatDescription(uniqueData.description);

  return (
    <section className="relative w-full bg-gray py-16 lg:py-24 bg-[#EDEDED]">
      <div className="mx-auto max-w-[1684px] px-4">
        <div className="grid grid-cols-12 gap-8 items-center">
          {/* LEFT CONTENT */}
          <div className="col-span-12 lg:col-span-6">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#B9723A] mb-6">
                {uniqueData.title}
              </p>

              <h2 className="font-bold text-3xl lg:text-4xl 2xl:text-5xl leading-tight mb-5 text-black">
                {uniqueData.sub_title}
              </h2>
              <div className="hidden lg:block text-gray-700 space-y-3">
                {descriptionParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 flex ">
            <div className="w-[38%]">
              <div
                className="relative overflow-hidden pb-[170%]
                [clip-path:polygon(100%_0%,100%_70%,75%_100%,0%_100%,0%_0%)]"
              >
                <Image
                  src={uniqueData.image_1}
                  alt="Investo property"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

            <div className="w-[62%]">
              <div
                className="relative h-full overflow-hidden
                [clip-path:polygon(100%_0%,100%_100%,0%_100%,0%_70%,25%_0%)]"
              >
                <Image
                  src={uniqueData.image_2}
                  alt="Investo investment"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>

          {/* MOBILE TEXT */}
          <div className="col-span-12 lg:hidden mt-8 text-gray-700 space-y-4">
            {descriptionParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
