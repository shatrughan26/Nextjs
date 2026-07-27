"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";

interface UserCardProp {
  username: string;
  image: string;
  isFollowing?: boolean;
}

export default function SearchComp({
  username,
  image,
  isFollowing = false,
}: UserCardProp) {
  const router = useRouter();

  const [following, setFollowing] = useState(isFollowing);
  const [loading, setLoading] = useState(false);

  // Keep local state synchronized with parent updates
  useEffect(() => {
    setFollowing(isFollowing);
  }, [isFollowing]);

  const handleFollow = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();

    if (loading) return;

    try {
      setLoading(true);

      const response = await api.post(
        `/users/${username}/follow/`
      );

      setFollowing(response.data.following);
    } catch (error) {
      console.error(error);
      alert("Unable to follow user.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={() =>
        router.push(`/oneclickprofileview/${username}`)
      }
      className="flex items-center justify-between rounded-xl border bg-white p-4 shadow-md transition hover:shadow-lg cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <Image
          src={image || "/profile.jpg"}
          alt={username}
          width={50}
          height={50}
          unoptimized
          className="rounded-full border object-cover"
        />

        <div>
          <h3 className="font-semibold text-gray-900">
            {username}
          </h3>

          <p className="text-sm text-gray-500">
            @{username.toLowerCase()}
          </p>
        </div>
      </div>

      <button
        onClick={handleFollow}
        disabled={loading}
        className={`rounded-lg px-5 py-2 font-medium transition ${
          following
            ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
            : "bg-blue-600 text-white hover:bg-blue-700"
        } ${
          loading
            ? "cursor-not-allowed opacity-70"
            : ""
        }`}
      >
        {loading
          ? "Loading..."
          : following
          ? "Following"
          : "Follow"}
      </button>
    </div>
  );
}