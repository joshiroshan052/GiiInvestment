import HeroSection from "@/components/user/sections/HeroSection";
import HomeStatistics from "@/components/user/sections/HomeStatistics";
import LegacySection from "@/components/user/sections/legacySection";
import Owner from "@/components/user/sections/owner";
import WhyInvesto from "@/components/user/sections/whyInvestement";
import Head from "next/head";
import React from "react";
import ContactPage from "./contact/page";

const HomePage = () => {
  return (
    <div>
      <Head>
        <title>Golden Imperious Investment LLC</title>
      </Head>
      <HeroSection />
      <LegacySection />
      <Owner />
      <WhyInvesto />
      <HomeStatistics />
    </div>
  );
};

export default HomePage;
