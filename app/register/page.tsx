"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      alert(data.message);

      if (response.ok) {
        router.push("/login");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center p-6">

    <div className="w-full max-w-6xl grid md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden">

      {/* Left Side */}
      <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-12">

        <h1 className="text-5xl font-extrabold mb-6">
          RAJORA
        </h1>

        <h2 className="text-3xl font-bold mb-4">
          Join Our Community 🚀
        </h2>

        <p className="text-lg opacity-90 leading-8">
          Create your account and become a part of
          Rajora Community where developers connect,
          learn and grow together.
        </p>

        <div className="mt-10 space-y-4 text-lg">
          <p>🚀 Share Knowledge</p>
          <p>💬 Ask Questions</p>
          <p>❤️ Like & Comment</p>
          <p>👨‍💻 Connect with Developers</p>
        </div>

      </div>

      {/* Right Side */}

      <div className="flex items-center justify-center p-10">

        <form
          onSubmit={handleRegister}
          className="w-full max-w-md"
        >

          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Register
          </h2>

          <p className="text-gray-500 mb-8">
            Create your Rajora account
          </p>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mb-4 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mb-4 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="mb-6 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white transition hover:scale-105 hover:shadow-xl"
          >
            Create Account
          </button>

          <p className="mt-6 text-center text-gray-600">
            Already have an account?{" "}
            <span
              onClick={() => router.push("/login")}
              className="cursor-pointer font-semibold text-blue-600 hover:underline"
            >
              Login
            </span>
          </p>

        </form>

      </div>

    </div>

  </div>
);
}