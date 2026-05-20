"use client";

import Navbar from "@/components/Navbar";
import { User, Lock, Mail, ChevronRight, Github, Chrome } from "lucide-react";
import { useState } from "react";

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <main className="min-h-screen bg-white dark:bg-[#0f0f0f]">
      <Navbar />

      <div className="pt-32 pb-24 px-6 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-serif mb-4 tracking-tight uppercase">
              {isLogin ? "Welcome Back" : "Join étoile"}
            </h1>
            <p className="text-zinc-500 text-xs uppercase tracking-widest">
              {isLogin 
                ? "Access your exclusive collections and orders." 
                : "Experience the world of fine jewelry."}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex border-b border-zinc-100 dark:border-zinc-800 mb-10">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${
                isLogin ? "text-accent border-b-2 border-accent" : "text-zinc-400"
              }`}
            >
              Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${
                !isLogin ? "text-accent border-b-2 border-accent" : "text-zinc-400"
              }`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold flex items-center gap-2">
                  <User size={12} /> Full Name
                </label>
                <input 
                  type="text" 
                  placeholder="Liza Doe"
                  className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
                />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold flex items-center gap-2">
                <Mail size={12} /> Email Address
              </label>
              <input 
                type="email" 
                placeholder="liza@example.com"
                className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold flex items-center gap-2">
                <Lock size={12} /> Password
              </label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
              />
            </div>

            {isLogin && (
              <div className="text-right">
                <button type="button" className="text-[10px] uppercase tracking-widest text-zinc-400 hover:text-accent transition-colors">
                  Forgot Password?
                </button>
              </div>
            )}

            <button className="w-full bg-foreground text-background py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center gap-3">
              {isLogin ? "Sign In" : "Create Account"}
              <ChevronRight size={16} />
            </button>
          </form>

          {/* Social Auth */}
          <div className="mt-12">
            <div className="relative flex items-center justify-center mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-100 dark:border-zinc-800"></div>
              </div>
              <span className="relative px-4 bg-white dark:bg-[#0f0f0f] text-[10px] text-zinc-400 uppercase tracking-widest">
                Or Continue With
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 py-3 border border-zinc-200 dark:border-zinc-800 rounded-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-[10px] uppercase tracking-widest font-bold">
                <Chrome size={16} /> Google
              </button>
              <button className="flex items-center justify-center gap-3 py-3 border border-zinc-200 dark:border-zinc-800 rounded-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-[10px] uppercase tracking-widest font-bold">
                <Github size={16} /> Github
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Minimal */}
      <footer className="py-10 px-6 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-center text-zinc-400 uppercase tracking-widest">
        &copy; 2026 étoile Jewellery. All Rights Reserved.
      </footer>
    </main>
  );
}
