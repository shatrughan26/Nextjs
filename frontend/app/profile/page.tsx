"use client";

import Image from "next/image";
import Sidebar from "@/components/sidebar";
export default function ProfilePage() {
  const profile = {
    name: "Sonu Sharma",
    username: "@sonu",
    bio: "💻 Full Stack Developer | React | Django | AI Enthusiast. Passionate about building scalable web applications and learning new technologies.",
    image: "/profile.jpg", // Place profile.jpg inside public/
    followers: 120,
    following: 85,
  };

  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="h-38 w-full bg-linear-to-r"></div>

      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl -mt-24 p-8">
          <div className="flex justify-center">
            <Image
              src={profile.image}
              alt="Profile"
              width={160}
              height={160}
              className="rounded-full border-4 border-white object-cover shadow-lg"
            />
          </div>

          {/* Name */}
          <div className="text-center mt-6">
            <h1 className="text-4xl font-bold text-gray-800">{profile.name}</h1>

            <p className="text-gray-500 mt-1">{profile.username}</p>
          </div>

          {/*Bio*/}
          <div className="mt-6">
            <p className="text-center text-gray-700 leading-7 max-w-2xl mx-auto">
              {profile.bio}
            </p>
          </div>

          {/* Followers */}
          <div className="flex justify-center gap-16 mt-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-blue-600">
                {profile.followers}
              </h2>

              <p className="text-gray-600">Followers</p>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold text-blue-600">
                {profile.following}
              </h2>
              <p className="text-gray-600">Following</p>
            </div>
          </div>

          {/* Button */}

          <div className="flex justify-center mt-8">
            <div className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 rounded-full font-semibold shadow-lg">
              <button>Edit Profile</button>
            </div>
          </div>

          {/* Posts Section */}
          <div className="mt-10 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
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
