"use client";

import React, { useEffect, useState } from "react";
import Footer from "@/components/user/Footer";
import NavBar from "@/components/user/NavBar";
import StoreInitializer from "@/components/store/StoreInitializer";
import { getSiteSettings } from "@/components/api/api";

export default function UserLayout({ children }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [siteSettings] = await Promise.all([getSiteSettings()]);
        setData({ siteSettings });
        console.log("Data:", { siteSettings });
        setError(null);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Unable to load site data
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <StoreInitializer siteSettings={data.siteSettings} />
      <NavBar />
      {children}
      <Footer />
    </>
  );
}
