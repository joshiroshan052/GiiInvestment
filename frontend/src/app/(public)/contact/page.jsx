"use client";

import React from "react";
import Image from "next/image";

const ContactPage = () => {
  return (
    <div className="w-full">
      {/* ================= HERO SECTION ================= */}
      <div className="relative h-screen overflow-hidden">
        {/* Background Image */}
        <Image
          src="/assets/golden.png"
          alt="Golden Team"
          fill
          priority
          className="object-cover"
        />

        {/* Top Shadow */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/90 to-transparent z-10" />

        {/* Bottom Shadow */}
        <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-black/90 to-transparent z-10" />

        {/* Content Overlay */}
        <div className="absolute inset-0 z-20 container mx-auto px-5">
          {/* Breadcrumb */}
          <div className="pt-[150px] flex items-center gap-1 text-white text-sm">
            Home
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
            Contact
          </div>

          {/* Hero Text */}
          <div className="flex flex-col justify-end h-[60vh]">
            <h1 className="text-white font-bold lg:text-7xl md:text-5xl text-3xl max-w-3xl leading-tight">
              Smart capital starts with smart counsel.
            </h1>

            <p className="mt-4 text-white text-lg md:text-xl max-w-3xl font-medium">
              Investo works with a select group of clients who value strategy
              over speculation. We’re ready to discuss your clear, discreet,
              long-term investment vision.
            </p>
          </div>
        </div>
      </div>

      {/* ================= CONTACT SECTION ================= */}
      <section className="relative bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* ================= LEFT IMAGE ================= */}
            <div className="relative w-full h-[520px]">
              <div className="absolute inset-0 flex">
                {/* LEFT SHAPE */}
                <div className="w-[40%]">
                  <div
                    className="relative h-full overflow-hidden
                  [clip-path:polygon(100%_0%,100%_70%,75%_100%,0%_100%,0%_0%)]"
                  >
                    <Image
                      src="/assets/left-women.png"
                      alt="Professional Team"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* RIGHT SHAPE */}
                <div className="w-[60%]">
                  <div
                    className="relative h-full overflow-hidden
                  [clip-path:polygon(100%_0%,100%_100%,0%_100%,0%_70%,25%_0%)]"
                  >
                    <Image
                      src="/assets/right-women.png"
                      alt="Consulting Office"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ================= RIGHT CONTENT ================= */}
            <div>
              <span className="text-[#FFB14F] font-semibold uppercase tracking-wide">
                Contact Us
              </span>

              <h2 className="mt-2 text-4xl font-bold text-gray-900">
                Get in touch
              </h2>

              <p className="mt-4 text-gray-600 max-w-lg">
                Have questions or want to work with us? Fill out the form and
                our team will get back to you shortly.
              </p>

              {/* //form */}
              <form noValidate className="mt-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter first name"
                      className="w-full border border-gray-300 px-4 py-3 focus:border-black text-black outline-none"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter last name"
                      className="w-full border border-gray-300 px-4 py-3 focus:border-black text-black outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="Enter email address"
                      className="w-full border border-gray-300 px-4 py-3 focus:border-black text-black outline-none"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+977 98XXXXXXXX"
                      className="w-full border border-gray-300 px-4 py-3 focus:border-black text-black outline-none"
                    />
                  </div>

                  {/* Message */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Write your message..."
                      className="w-full border border-gray-300 px-4 py-3 focus:border-black text-black outline-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="bg-black text-white px-8 py-4 hover:bg-gray-900 transition"
                    >
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAP ================= */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4414093544415!2d85.42401197546616!3d27.67274902620248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1aa55de98849%3A0x4db7fd5ff6e3fb8d!2sIndrayani%20Temple!5e0!3m2!1sen!2snp!4v1746719905327!5m2!1sen!2snp"
        className="w-full h-[500px] border-0"
        loading="lazy"
        allowFullScreen
      />
    </div>
  );
};

export default ContactPage;
