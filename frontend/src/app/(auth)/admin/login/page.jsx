"use client";

import React, { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/components/api/auth";

import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Lock, User, Eye, EyeOff, LogIn } from "lucide-react";

const AdminLogin = () => {
  const router = useRouter();

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await adminLogin(formData);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Invalid credentials. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={{
            background: { color: { value: "transparent" } },
            fpsLimit: 120,
            interactivity: {
              events: {
                onClick: { enable: true, mode: "push" },
                onHover: { enable: true, mode: "repulse" },
                resize: true,
              },
              modes: {
                push: { quantity: 4 },
                repulse: { distance: 100, duration: 0.4 },
              },
            },
            particles: {
              color: { value: "#ffffff" },
              links: {
                color: "#ffffff",
                distance: 150,
                enable: true,
                opacity: 0.1,
                width: 1,
              },
              move: {
                enable: true,
                speed: 1,
                direction: "none",
                outModes: { default: "bounce" },
              },
              number: { density: { enable: true, area: 800 }, value: 80 },
              opacity: { value: 0.1 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
          }}
        />
      </div>
      <Card className="w-full max-w-100 border-none bg-white/85 backdrop-blur-md z-10 rounded-4xl overflow-hidden relative py-4">
        <CardHeader className="space-y-4 pt-1">
          <div className="flex flex-col items-center">
            <div className="transition-transform duration-500 hover:scale-105 mb-4">
              <img
                src="/logo.png"
                className="w-32 h-auto opacity-90"
                alt="Logo"
              />
            </div>
            <div className="text-center space-y-1.5">
              <CardTitle className="text-xl font-semibold tracking-tight text-slate-900">
                Welcome back
              </CardTitle>
              <CardDescription className="text-slate-500 text-sm">
                Enter your administrative credentials
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-8 pb-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <Alert
                variant="destructive"
                className="py-2.5 border-none bg-red-50 text-red-600 animate-in fade-in slide-in-from-top-2"
              >
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs font-medium">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label
                htmlFor="username"
                className="text-xs font-semibold uppercase tracking-widest text-slate-800 ml-1"
              >
                Username
              </Label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                  <User className="h-4 w-4 text-slate-400 group-focus-within:text-slate-900 transition-colors duration-300" />
                </div>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="pl-11 h-11 border-slate-100 bg-slate-50/50 rounded-full focus:bg-white focus:ring-0 focus:border-slate-300 transition-all duration-300 placeholder:text-slate-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-xs font-semibold uppercase tracking-widest text-slate-800 ml-1"
              >
                Password
              </Label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                  <Lock className="h-4 w-4 text-slate-400 group-focus-within:text-slate-900 transition-colors duration-300" />
                </div>
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="pl-11 pr-11 h-11 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-0 focus:border-slate-300 transition-all duration-300 placeholder:text-slate-300 rounded-full"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600 focus:outline-none transition-colors duration-300 "
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 mt-4 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-full transition-all duration-300 active:scale-[0.98]"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  <span className="text-sm">Authenticating...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  <span className="text-sm tracking-wide">Sign In</span>
                </div>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="absolute bottom-6 w-full text-center z-10">
        <p className="text-sm text-white/50">
          © {new Date().getFullYear()} Admin Portal • Golden Imperious
          Investment
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
