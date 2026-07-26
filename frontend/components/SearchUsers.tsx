"use client";

import SearchComp from "./searchcomp";
import { useState } from "react";
import api from "@/lib/axios";

interface User {
  id: number;
  username: string;
  profile_image?: string;
  is_following?: boolean;
}

export default function SearchUsers() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<User[]>([]);

  const searchUsers = async (value: string) => {
    setQuery(value);

    if (!value.trim()) {
      setUsers([]);
      return;
    }

    try {
      const res = await api.get(`explore/?q=${value}`);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full">
      <input
        value={query}
        onChange={(e) => searchUsers(e.target.value)}
        placeholder="Search users..."
        className="w-full rounded-lg border px-4 py-2"
      />

      <div className="mt-3">
        {users.map((user) => (
          <SearchComp
            key={user.id}
            username={user.username}
            image={
              user.profile_image || "/profile.jpg"
            }
            isFollowing={user.is_following}
          />
        ))}
      </div>
    </div>
  );
}