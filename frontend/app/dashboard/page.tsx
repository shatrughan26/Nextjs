"use client";

import Sidebar from "@/components/sidebar";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

export default function Dashboard() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get("/profile/");

      setUsername(response.data.username);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="min-h h-screen">
      <Sidebar />
      <main className="ml-28 min-h-screen relative">
        <div className="pt-10 px-8">
          <h1 className="text-4xl font-bold">Dashboard</h1>
        </div>

        <div className="fixed bottom-8 left-1/2 -translate-x-1/2">
          <div className="bg-white shadow-xl rounded-2xl px-8 py-5 text-center border">
            <p className="text-gray-500 text-sm">Logged in as</p>
            <h2 className="text-2xl font-bold text-blue-600 mt-2">
              @{username}
            </h2>
          </div>
        </div>
      </main>
    </div>
  );
}
