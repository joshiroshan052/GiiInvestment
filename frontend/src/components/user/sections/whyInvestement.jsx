"use client";

import Image from "next/image";
import leftImage from "../../../../public/assets/left.png";
import rightImage from "../../../../public/assets/right.png";

export default function WhyInvesto() {
  return (
    <section className="relative w-full bg-gray py-16 lg:py-24 bg-[#EDEDED]">
      <div className="mx-auto max-w-[1684px] px-4">
        <div className="grid grid-cols-12 gap-8 items-center">
          {/* LEFT CONTENT */}
          <div className="col-span-12 lg:col-span-6">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#B9723A] mb-6">
                What makes Investo unique?
              </p>

              <h2 className="font-bold text-3xl lg:text-4xl 2xl:text-5xl leading-tight mb-8 text-black">
                The Investo Difference: Security, Clarity, and Performance.
              </h2>

              <div className="hidden lg:block text-gray-700 space-y-4">
                <p>
                  What truly sets Investo apart is our unwavering commitment to
                  capital preservation.
                </p>
                <p>
                  A disciplined, asset-first approach ensures predictable growth
                  and peace of mind.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGES */}
          <div className="col-span-12 lg:col-span-6 flex ">
            {/* LEFT IMAGE */}
            <div className="w-[38%]">
              <div
                className="relative overflow-hidden pb-[170%]
                [clip-path:polygon(100%_0%,100%_70%,75%_100%,0%_100%,0%_0%)]"
              >
                <Image
                  src={leftImage}
                  alt="Investo property"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="w-[62%]">
              <div
                className="relative h-full overflow-hidden
                [clip-path:polygon(100%_0%,100%_100%,0%_100%,0%_70%,25%_0%)]"
              >
                <Image
                  src={rightImage}
                  alt="Investo investment"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* MOBILE TEXT */}
          <div className="col-span-12 lg:hidden mt-8 text-gray-700 space-y-4">
            <p>
              What truly sets Investo apart is our unwavering commitment to
              capital preservation.
            </p>
            <p>
              Secure, asset-backed opportunities built for long-term growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
