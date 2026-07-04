"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const userName = localStorage.getItem("userName");
    const userEmail = localStorage.getItem("userEmail");

    if (userName) setName(userName);
    if (userEmail) setEmail(userEmail);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center p-6">

      <div className="w-full max-w-xl rounded-3xl bg-white shadow-2xl p-10 text-center">

        <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-blue-600 text-5xl font-bold text-white">
          {name ? name.charAt(0).toUpperCase() : "R"}
        </div>

        <h1 className="text-3xl font-bold text-gray-800">
          {name || "Rajora User"}
        </h1>

        <p className="mt-2 text-gray-500">
          {email || "No Email"}
        </p>

        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="rounded-xl bg-blue-50 p-4">
            <h2 className="text-2xl font-bold text-blue-600">0</h2>
            <p className="text-sm text-gray-600">Posts</p>
          </div>

          <div className="rounded-xl bg-pink-50 p-4">
            <h2 className="text-2xl font-bold text-pink-600">0</h2>
            <p className="text-sm text-gray-600">Likes</p>
          </div>

          <div className="rounded-xl bg-green-50 p-4">
            <h2 className="text-2xl font-bold text-green-600">0</h2>
            <p className="text-sm text-gray-600">Comments</p>
          </div>
        </div>

        <button
          onClick={() => router.push("/community")}
          className="mt-8 w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white hover:shadow-xl"
        >
          Back to Community
        </button>

      </div>

    </div>
  );
}