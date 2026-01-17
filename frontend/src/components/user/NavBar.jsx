"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "../../../public/logo.png";
import { getNavigation } from "@/components/api/api";
import { getSiteSettings } from "@/components/api/api";

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navItems, setNavItems] = useState([]);
  const [siteSettings, setSiteSettings] = useState({});
  const [loading, setLoading] = useState(true);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [navData, settingsData] = await Promise.all([
          getNavigation(),
          getSiteSettings(),
        ]);
        setNavItems(navData);

        // Convert settings array to object for easier lookup
        const settingsObj = {};
        settingsData.forEach((setting) => {
          settingsObj[setting.key] = setting;
        });
        setSiteSettings(settingsObj);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Helper function to get setting value
  const getSetting = (key, defaultValue = "") => {
    if (loading) return defaultValue;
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

  // Helper function to get navigation item text
  const getNavItemText = (item) => {
    // Create setting key based on slug (remove 'nav-' prefix)
    const settingKey = `nav_${item.slug.replace("nav-", "")}_text`;
    return getSetting(settingKey, item.name);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Toggle navbar visibility
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setShowNavbar(false); // Scroll down — hide
      } else {
        setShowNavbar(true); // Scroll up — show
      }

      // Toggle scrolled style
      setIsScrolled(currentScrollY > 20);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  return (
    <>
      {/* Top Header Bar - Only show when not scrolled */}

      <div
        className={`
    fixed left-0 w-full z-50 transition-all duration-300
    ${showNavbar ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full"}
    ${isScrolled ? "bg-white text-black shadow-md" : "bg-transparent text-white"}
  `}
      >
        <div className="container mx-auto px-4 py-2 flex items-center justify-between  relative z-10 text-xl ">
          <Link href="/">
            <Image src={logo} className="h-12 lg:h-[100px] w-auto" alt="Logo" />
          </Link>

          {/* Desktop Menu */}
          <div
            className={`hidden md:flex gap-6 ${isScrolled ? "px-20 h-[55px] items-center" : ""}`}
          >
            {navItems
              .filter((item) => item.status)
              .map((item) => {
                const href = item.type === "page" ? `/${item.slug}` : item.url;
                const isActive = pathname === href;
                return (
                  <Link
                    key={item.id}
                    href={href}
                    className={`${isActive ? "text-[#B8A559] font-medium" : ""}`}
                  >
                    {getNavItemText(item)}
                  </Link>
                );
              })}
          </div>

          {/* Contact button */}
          <div className="hidden md:block">
            <button
              type="button"
              className={`
    relative flex items-center justify-center gap-3 rounded-full px-6 py-3 overflow-hidden
    shadow-2xl transition-all duration-300
    before:absolute before:rounded-full before:duration-500 before:ease-out
    before:h-0 before:w-0 hover:before:h-56 hover:before:w-56
    ${
      isScrolled
        ? "bg-black text-white before:bg-white hover:text-black"
        : "bg-white text-black before:bg-black hover:text-white"
    }
  `}
            >
              <span className="relative z-10">Invest Portal</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="relative z-10 size-6 transition-colors"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={toggleMenu}>
              {isOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-6 hover:text-[#B8A559]"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M4 18q-.425 0-.712-.288T3 17t.288-.712T4 16h16q.425 0 .713.288T21 17t-.288.713T20 18zm0-5q-.425 0-.712-.288T3 12t.288-.712T4 11h16q.425 0 .713.288T21 12t-.288.713T20 13zm0-5q-.425 0-.712-.288T3 7t.288-.712T4 6h16q.425 0 .713.288T21 7t-.288.713T20 8z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M4 18q-.425 0-.712-.288T3 17t.288-.712T4 16h16q.425 0 .713.288T21 17t-.288.713T20 18zm0-5q-.425 0-.712-.288T3 12t.288-.712T4 11h16q.425 0 .713.288T21 12t-.288.713T20 13zm0-5q-.425 0-.712-.288T3 7t.288-.712T4 6h16q.425 0 .713.288T21 7t-.288.713T20 8z"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Slide-in Mobile Menu */}
          <div
            className={`
            fixed top-0 right-0 h-full w-[70%] max-w-sm  border-l  z-100 flex flex-col items-center gap-6 pt-20 px-6
            transition-transform duration-300 ease-in-out cursor-auto
            ${isOpen ? "translate-x-0" : "translate-x-full"}
          `}
          >
            {navItems
              .filter((item) => item.status)
              .map((item) => {
                const href = item.type === "page" ? `/${item.slug}` : item.url;
                const isActive = pathname === href;
                return (
                  <Link
                    key={item.id}
                    href={href}
                    onClick={toggleMenu}
                    className={`${isActive ? "text-[#B8A559] font-bold" : ""}`}
                  >
                    {getNavItemText(item)}
                  </Link>
                );
              })}
            <button
              type="button"
              className="bg-white text-black px-4 py-2 rounded-md text-sm hover:bg-black hover:text-white"
            >
              Contact us
            </button>
          </div>

          {/* Overlay */}
          {isOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={toggleMenu}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
