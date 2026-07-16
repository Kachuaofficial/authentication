"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { log } from "console";

export default function SignUpPage() {
  const router = useRouter();

  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);

  const [loading, setLoading] = React.useState(false);

  const onSignUp = async () => {
    // Add your signup logic here

    try {
      setLoading(true);
      const response =  await axios.post("/api/users/signup", user)
      console.log("signup success", response.data);
      router.push("/login")
      
    } catch (error:any) {
      console.log("signup failed", error.message);
      
      toast.error(error.message)
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-6 sm:px-6 lg:px-8">

          <h1>{loading ? "Processing" : "Signup"}</h1>
      {/* Form Container / Card */}
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold  tracking-tight">
            ✨ Create an account
          </h1>
          <p className="mt-2 text-sm">
            Sign up to get started with our platform
          </p>
        </div>

        <div className="space-y-5">
          {/* Username Input */}
          <div className="flex flex-col space-y-1">
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-300"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="johndoe123"
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              className="kawaii-input w-full placeholder:italic placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all duration-200"
            />
          </div>

          {/* Email Input */}
          <div className="flex flex-col space-y-1">
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-300"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              className="kawaii-input w-full placeholder:italic placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all duration-200"
            />
          </div>

          {/* Password Input */}
          <div className="flex flex-col space-y-1">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              className="kawaii-input w-full placeholder:italic placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all duration-200"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={onSignUp}
            type="button"
            className={`w-full py-2 px-4 rounded-lg text-white font-semibold ${buttonDisabled ? "bg-gray-400 cursor-not-allowed" : "bg-pink-500 hover:bg-pink-600 transition-colors duration-200"}`}
            disabled={buttonDisabled}
          >
            {buttonDisabled ? "No signup" : "signup"}
          </button>
        </div>

        {/* Footer Link */}
        <p className="text-sm text-center text-gray-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-indigo-400 hover:text-indigo-300 hover:underline transition-colors duration-200"
          >
            Log in here
          </Link>
        </p>
    </div>
  );
}
