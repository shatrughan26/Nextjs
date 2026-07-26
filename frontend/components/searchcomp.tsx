"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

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

  return (
    <div
      onClick={() => router.push(`/oneclickprofileview/${username}`)}
      className="flex items-center justify-between bg-white p-4 rounded-xl shadow-md border hover:shadow-lg transition cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <Image
          src={image || "/profile.jpg"}
          alt={username}
          width={50}
          height={50}
          unoptimized
          className="rounded-full object-cover border"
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
        onClick={(e) => {
          e.stopPropagation(); // Prevent navigation when clicking the button
          // Follow/Unfollow API will go here later
        }}
        className={`px-5 py-2 rounded-lg font-medium transition ${
          isFollowing
            ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
}