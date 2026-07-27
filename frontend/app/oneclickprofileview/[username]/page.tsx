"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Sidebar from "@/components/sidebar";
import api from "@/lib/axios";

interface Profile {
  username: string;
  name: string;
  bio: string;
  gender: string;
  profile_image: string | null;
  is_following: boolean;

  follower_count: number;
  following_count: number;
}

export default function UserProfilePage() {
  const { username } = useParams();

  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    try {
      const response = await api.get(`/users/${username}/`);
      setProfile(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleFollow = async () => {
    try {
      const response = await api.post(`/users/${username}/follow/`);

      setProfile((prev) => {
        if (!prev) return prev;

        const following = response.data.following;

        return {
          ...prev,
          is_following: following,
          followers_count: following
            ? prev.follower_count + 1
            : prev.follower_count - 1,
        };
      });
    } catch (error) {
      console.error(error);
    }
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

      {/* Cover */}
      <div className="h-38 w-full bg-gradient-r" />

      <div className="mx-auto max-w-4xl px-6">
        <div className="-mt-24 rounded-3xl bg-white p-8 shadow-xl">
          {/* Profile Image */}
          <div className="flex justify-center">
            <Image
              src={profile.profile_image || "/profile.jpg"}
              alt={profile.username}
              width={170}
              height={170}
              unoptimized
              className="rounded-full border-4 border-white object-cover shadow-xl"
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

          {/* Follow Button */}
          <div className="mt-10 flex justify-center">
            <button
              onClick={handleFollow}
              className={`rounded-full px-8 py-3 font-semibold shadow-lg transition ${
                profile.is_following
                  ? "bg-gray-300 text-gray-800 hover:bg-gray-400"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {profile.is_following ? "Following" : "Follow"}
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
