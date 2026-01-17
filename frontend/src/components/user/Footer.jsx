import React, { useState, useEffect } from "react";
import logo from "../../../public/assets/logo/logo.png";
import Image from "next/image";
import { getSiteSettings } from "@/components/api/api";
import "./footer.css";

const Footer = () => {
  const [siteSettings, setSiteSettings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSiteSettings = async () => {
      try {
        const data = await getSiteSettings();
        const settingsObj = {};
        data.forEach((setting) => {
          settingsObj[setting.key] = setting;
        });
        setSiteSettings(settingsObj);
      } catch (error) {
        console.error("Failed to fetch site settings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSiteSettings();
  }, []);

  // Helper function to get setting value
  const getSetting = (key, defaultValue = "") => {
    const setting = siteSettings[key];
    if (!setting) return defaultValue;

    switch (setting.type) {
      case "text":
        return setting.text || defaultValue;
      case "description":
        return setting.description || defaultValue;
      case "url":
        return setting.url || defaultValue;
      default:
        return defaultValue;
    }
  };
  return (
    <>
      <div className="bg-black py-10">
        <div className="container mx-auto px-4 pt-10 pb-2">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
            <div className="bg-[#93939744] green-700 px-2 py-2 flex gap-2 rounded-xl">
              <div className="bg-black p-1 rounded-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-10"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <title>phone</title>
                  <path
                    fill="currentColor"
                    d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.28-.28.67-.36 1.02-.25c1.12.37 2.32.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57c.11.35.03.74-.25 1.02z"
                  />
                </svg>
              </div>
              <div>
                <div className="font-bold">
                  {getSetting(
                    "footer_question_title",
                    "Have any Question? Call Us",
                  )}
                </div>
                <div className="font-thin text-gray-200">
                  {getSetting("footer_phone", "9840098672 / 9818556455")}
                </div>
              </div>
            </div>
            <div className="bg-[#93939744] green-700 px-2 py-2 flex gap-2 rounded-xl">
              <div className="bg-black p-1 rounded-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-10"
                  viewBox="0 0 16 16"
                >
                  <path
                    fill="currentColor"
                    d="M7.572 11.982a2.2 2.2 0 0 0-.52 1.953C4.488 13.573 3 11.764 3 10v-.5A1.5 1.5 0 0 1 4.5 8h6.023c.02.483.22.951.582 1.305l.518.506a2 2 0 0 1-.712 1.121l-.785-.186a2.07 2.07 0 0 0-2.01.628zM8 1.5A2.75 2.75 0 1 1 8 7a2.75 2.75 0 0 1 0-5.5m3.584 6.081l.283-.75c.258-.68 1.062-1.016 1.74-.727l.388.166c.473.202.865.568.947 1.06c.457 2.725-1.908 6.601-4.63 7.59c-.492.178-1.024.04-1.445-.246l-.346-.235a1.184 1.184 0 0 1-.204-1.79l.545-.607a1.07 1.07 0 0 1 1.034-.323l1.225.29q1.457-.91 1.562-2.56l-.878-.86a.94.94 0 0 1-.221-1.008"
                  />
                </svg>
              </div>
              <div>
                <div className="font-bold">
                  {getSetting("footer_support_title", "Support Center")}
                </div>
                <div className="font-thin text-gray-200">
                  {getSetting(
                    "footer_support_phone",
                    "9840098672 / 9818556455",
                  )}
                </div>
              </div>
            </div>
            <div className="bg-[#93939744] green-700 px-2 py-2 flex gap-2 rounded-xl">
              <div className="bg-black p-1 rounded-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-10"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m4.2 14.2L11 13V7h1.5v5.2l4.5 2.7z"
                  />
                </svg>
              </div>
              <div>
                <div className="font-bold">
                  {getSetting("footer_available_title", "Available")}
                </div>
                <div className="font-thin text-gray-200">
                  {getSetting("footer_business_hours", "Mon-Fri : 9am - 5pm")}
                </div>
              </div>
            </div>
          </div>
          <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 mt-10">
            <div>
              <div className="font-bold text-xl mb-4">GII Investment</div>
              <div className="text-gray-300 mb-4">
                {getSetting(
                  "footer_description",
                  "Your trusted partner in investment solutions. We provide comprehensive financial services and investment opportunities to help you achieve your financial goals.",
                )}
              </div>
              <div className="flex gap-4">
                <a
                  href={getSetting("footer_facebook", "#")}
                  className="bg-[#93939744] p-2 rounded-full hover:bg-gray-600 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href={getSetting("footer_twitter", "#")}
                  className="bg-[#93939744] p-2 rounded-full hover:bg-gray-600 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href={getSetting("footer_linkedin", "#")}
                  className="bg-[#93939744] p-2 rounded-full hover:bg-gray-600 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href={getSetting("footer_instagram", "#")}
                  className="bg-[#93939744] p-2 rounded-full hover:bg-gray-600 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C8.396 0 7.996.014 6.802.06 5.609.107 4.835.218 4.173.388c-.69.19-1.278.442-1.867.832-.64.427-1.178.99-1.605 1.63-.39.59-.642 1.178-.832 1.867-.17.662-.281 1.436-.328 2.629C.014 7.996 0 8.396 0 12.017s.014 4.021.06 5.215c.047 1.193.158 1.967.328 2.629.19.69.442 1.278.832 1.867.427.64.99 1.178 1.63 1.605.59.39 1.178.642 1.867.832.662.17 1.436.281 2.629.328C7.996 23.986 8.396 24 12.017 24s4.021-.014 5.215-.06c1.193-.047 1.967-.158 2.629-.328.69-.19 1.278-.442 1.867-.832.64-.427 1.178-.99 1.605-1.63.39-.59.642-1.178.832-1.867.17-.662.281-1.436.328-2.629.046-1.194.06-1.594.06-5.215s-.014-4.021-.06-5.215c-.047-1.193-.158-1.967-.328-2.629-.19-.69-.442-1.278-.832-1.867-.427-.64-.99-1.178-1.63-1.605-.59-.39-1.178-.642-1.867-.832-.662-.17-1.436-.281-2.629-.328C16.024.014 15.624 0 12.017 0zm0 2.16c3.538 0 3.958.013 5.357.06 1.302.044 2.012.22 2.483.366.526.162.895.357 1.287.749.392.392.587.761.749 1.287.146.471.322 1.181.366 2.483.047 1.399.06 1.819.06 5.357s-.013 3.958-.06 5.357c-.044 1.302-.22 2.012-.366 2.483-.162.526-.357.895-.749 1.287-.392.392-.761.587-1.287.749-.471.146-1.181.322-2.483.366-1.399.047-1.819.06-5.357.06s-3.958-.013-5.357-.06c-1.302-.044-2.012-.22-2.483-.366-.526-.162-.895-.357-1.287-.749-.392-.392-.587-.761-.749-1.287-.146-.471-.322-1.181-.366-2.483-.047-1.399-.06-1.819-.06-5.357s.013-3.958.06-5.357c.044-1.302.22-2.012.366-2.483.162-.526.357-.895.749-1.287.392-.392.761-.587 1.287-.749.471-.146 1.181-.322 2.483-.366 1.399-.047 1.819-.06 5.357-.06zm0 3.678a6.835 6.835 0 1 0 0 13.67 6.835 6.835 0 0 0 0-13.67zm0 11.268a4.433 4.433 0 1 1 0-8.866 4.433 4.433 0 0 1 0 8.866zm6.406-11.845a1.595 1.595 0 1 1-3.19 0 1.595 1.595 0 0 1 3.19 0z" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <div className="font-bold text-lg mb-4">
                {getSetting("footer_quick_links_title", "Quick Links")}
              </div>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a
                    href="#home"
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-lg mb-4">
                {getSetting("footer_services_title", "Services")}
              </div>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a
                    href="#investment"
                    className="hover:text-white transition-colors"
                  >
                    Investment Planning
                  </a>
                </li>
                <li>
                  <a
                    href="#portfolio"
                    className="hover:text-white transition-colors"
                  >
                    Portfolio Management
                  </a>
                </li>
                <li>
                  <a
                    href="#consultation"
                    className="hover:text-white transition-colors"
                  >
                    Financial Consultation
                  </a>
                </li>
                <li>
                  <a
                    href="#retirement"
                    className="hover:text-white transition-colors"
                  >
                    Retirement Planning
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-lg mb-4">
                {getSetting("footer_contact_info_title", "Contact Info")}
              </div>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5 mt-1 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <div>{getSetting("footer_address", "Kathmandu, Nepal")}</div>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <div>
                    {getSetting("footer_email", "info@giiinvestment.com")}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <div>
                    {getSetting("footer_phone", "9840098672 / 9818556455")}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center p-3 border-t border-[#B7A559] mt-5">
            Copyright © {new Date().getFullYear()} 
            <span className="text-[#B7A559]">
              {getSetting(
                "footer_company_name",
                "Golden Imperious Investment LLC",
              )}
            </span>
            . All rights reserved. Privacy Policy
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
