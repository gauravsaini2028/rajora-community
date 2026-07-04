"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      if (response.ok) {
      localStorage.setItem("userId", data.user.id);
      localStorage.setItem("userName", data.user.name);

      router.push("/community");
      } else {
        alert(data.message);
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
          Welcome Back 👋
        </h2>

        <p className="text-lg opacity-90 leading-8">
          Login to continue sharing ideas,
          learning new technologies and connecting
          with developers in the Rajora Community.
        </p>

        <div className="mt-10 space-y-4 text-lg">
          <p>🚀 Share Knowledge</p>
          <p>💬 Discuss Projects</p>
          <p>❤️ Like & Comment</p>
          <p>👨‍💻 Build Community</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center p-10">

        <form
          onSubmit={handleLogin}
          className="w-full max-w-md"
        >

          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Login
          </h2>

          <p className="text-gray-500 mb-8">
            Sign in to your account
          </p>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mb-5 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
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
            Login
          </button>

          <p className="mt-6 text-center text-gray-600">
            Don't have an account?{" "}
            <span
              onClick={() => router.push("/register")}
              className="cursor-pointer font-semibold text-blue-600 hover:underline"
            >
              Register
            </span>
          </p>

        </form>

      </div>

    </div>

  </div>
);
}