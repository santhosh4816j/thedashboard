"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Home, BookOpen, BarChart2, Settings } from "lucide-react";

const items = [
  { id: "home", label: "Home", icon: Home },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "activity", label: "Activity", icon: BarChart2 },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");

  return (
    <nav className="flex md:flex-col gap-2 p-3 md:w-56 bg-panel/60 md:h-screen border-r border-white/5 fixed bottom-0 left-0 right-0 md:static z-10">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="relative flex-1 md:flex-none flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-zinc-300"
          >
            {isActive && (
              <motion.div
                layoutId="sidebar-highlight"
                className="absolute inset-0 bg-accent/20 rounded-xl"
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            )}
            <Icon size={18} className="relative z-10" />
            <span className="relative z-10 hidden md:inline">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
