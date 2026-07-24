"use client";

import Link from "next/link";
import {
  Home,
  Search,
  Bell,
  MessageSquare,
  Users,
  HelpCircle,
  Settings,
} from "lucide-react";

const menu = [
  { name: "Home", href: "/dashboard", icon: Home },
  { name: "Explore", href: "/explore", icon: Search },
  { name: "Messages", href: "/messages", icon: MessageSquare },
  { name: "Notification", href: "/notification", icon: Bell },
  { name: "Profile", href: "/profile", icon: Users },
  { name: "Help", href: "/help", icon: HelpCircle },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-4 top-4 h-[calc(100vh-2rem)] w-20 rounded-2xl bg-white shadow-xl z-50">
      <nav className="flex h-full flex-col py-4">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className="group relative flex h-16 items-center justify-center"
            >
              <div className="absolute h-12 w-12 rounded-xl bg-blue-600 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-75" />
              <Icon
                size={22}
                className="relative z-10 text-slate-600 transition-colors duration-300 group-hover:text-white"
              />
              <span className="pointer-events-none absolute left-20 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-blue-600 opacity-0 shadow-lg transition-all duration-300 group-hover:left-24 group-hover:opacity-100">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
