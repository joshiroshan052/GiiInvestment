"use client";

import { ToastProvider } from "@/components/admin/Common/Toast";
import SideBar from "@/components/admin/Layout/Sidebar";
import { isAuthenticated } from "@/components/api/token";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React, { useEffect } from "react";

const AdminLayout = ({ children }) => {
  useEffect(() => {
    if (!isAuthenticated()) {
      window.location.href = "/admin/login";
    }
  }, []);

  return (
    <ToastProvider>
      <SidebarProvider
        style={{
          "--sidebar-width-icon": "70px",
        }}
      >
        <div className="min-h-screen flex w-full">
          <SideBar />
          <div className="flex-1 bg-gray-50">
            <SidebarTrigger />
            <main className="p-6 text-black">{children}</main>
          </div>
        </div>
      </SidebarProvider>
    </ToastProvider>
  );
};

export default AdminLayout;
