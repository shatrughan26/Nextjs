"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Camera, LogOut } from "lucide-react";
import Sidebar from "@/components/sidebar";
import api from "@/lib/axios";

interface Profile {
  username: string;
  name: string;
  bio: string;
  mobile: string;
  gender: string;
  profile_image: string | null;

  followers_count: number;
  following_count: number;
}

export default function ProfilePage() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const uploadProfileImage = async (file: File) => {
    const formData = new FormData();
    formData.append("profile_image", file);

    try {
      setUploading(true);

      await api.patch("/profile/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      await fetchProfile();
    } catch (error) {
      console.error(error);
      alert("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = () => {
    // Remove JWT tokens
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    // Redirect to login page
    router.push("/login");
  };

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Sidebar />

      {/* Top Right Logout Button */}
      <div className="flex justify-end px-8 pt-6">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white shadow-lg transition hover:bg-red-700"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Cover */}
      <div className="h-20 w-full bg-gradient-to-r "></div>

      <div className="mx-auto max-w-4xl px-6">
        <div className="-mt-24 rounded-3xl bg-white p-8 shadow-xl">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div
              className="group relative cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <Image
                src={
                  profile.profile_image
                    ? `http://127.0.0.1:8000${profile.profile_image}`
                    : "/profile.jpg"
                }
                alt="Profile"
                width={170}
                height={170}
                unoptimized
                className="rounded-full border-4 border-white object-cover shadow-xl"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/45 opacity-0 transition duration-300 group-hover:opacity-100">
                <Camera size={34} className="text-white" />
              </div>

              {/* Upload Indicator */}
              {uploading && (
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/60">
                  <span className="text-sm font-semibold text-white">
                    Uploading...
                  </span>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (!file) return;

                if (!file.type.startsWith("image/")) {
                  alert("Please select a valid image.");
                  return;
                }

                if (file.size > 5 * 1024 * 1024) {
                  alert("Image must be smaller than 5 MB.");
                  return;
                }

                uploadProfileImage(file);
              }}
            />
          </div>

          {/* User Details */}
          <div className="mt-6 text-center">
            <h1 className="text-4xl font-bold">{profile.name}</h1>

            <p className="mt-2 text-lg text-gray-500">@{profile.username}</p>
          </div>

          {/* Bio */}
          <div className="mx-auto mt-6 max-w-2xl">
            <p className="text-center leading-7 text-gray-700">
              {profile.bio || "No bio yet."}
            </p>
          </div>

          {/* Followers */}
          <div className="mt-10 flex justify-center gap-20">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-blue-600">
                {profile.followers_count}
              </h2>
              <p className="text-gray-500">Followers</p>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold text-blue-600">
                {profile.following_count}
              </h2>
              <p className="text-gray-500">Following</p>
            </div>
          </div>

          {/* Edit Button */}
          <div className="mt-10 flex justify-center">
            <button className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700">
              Edit Profile
            </button>
          </div>

          {/* Posts */}
          <div className="mt-12 rounded-2xl border bg-white p-8 shadow-md">
            <h2 className="mb-6 text-2xl font-bold">Recent Posts</h2>

            <div className="rounded-xl border-2 border-dashed py-16 text-center text-gray-500">
              No Posts Yet
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
