"use client";

import { useState } from "react";
import api from "@/lib/axios";

interface User {
  id: number;
  username: string;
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
          <div
            key={user.id}
            className="rounded-lg p-3 hover:bg-gray-100 cursor-pointer"
          >
            @{user.username}
          </div>
        ))}
      </div>
    </div>
  );
}