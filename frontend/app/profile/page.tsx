"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Sidebar from "@/components/sidebar";
import api from "@/lib/axios";

interface Profile {
  username: string;
  name: string;
  bio: string;
  mobile: string;
  gender: string;
  profile_image: string | null;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get("/profile/");
      setProfile(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Sidebar />

      <div className="h-38 w-full bg-linear-to-r"></div>

      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl -mt-24 p-8">

          <div className="flex justify-center">
            <Image
              src={
                profile.profile_image
                  ? `http://127.0.0.1:8000${profile.profile_image}`
                  : "/profile.jpg"
              }
              alt="Profile"
              width={160}
              height={160}
              className="rounded-full border-4 border-white object-cover shadow-lg"
            />
          </div>

          <div className="text-center mt-6">
            <h1 className="text-4xl font-bold">
              {profile.name}
            </h1>

            <p className="text-gray-500">
              @{profile.username}
            </p>
          </div>

          <div className="mt-6">
            <p className="text-center text-gray-700 leading-7 max-w-2xl mx-auto">
              {profile.bio || "No bio yet."}
            </p>
          </div>

          <div className="flex justify-center gap-16 mt-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-blue-600">
                0
              </h2>
              <p className="text-gray-600">Followers</p>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold text-blue-600">
                0
              </h2>
              <p className="text-gray-600">Following</p>
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg">
              Edit Profile
            </button>
          </div>

          <div className="mt-10 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">
              Recent Posts
            </h2>

            <div className="text-center text-gray-500 py-16 border-2 border-dashed rounded-xl">
              No Posts Yet
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}