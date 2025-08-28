import React, { useState } from "react";
import { motion } from "framer-motion";
import Signupimg from "../assets/images/signup.jpg";

export default function Signup() {
  const [tab, setTab] = useState("login");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left side - Barber Image */}
        <div className="hidden md:flex items-center justify-center bg-gray-900">
          <img
            src={Signupimg}
            alt="Barber"
            className="object-cover w-full h-full opacity-90"
          />
        </div>

        {/* Right side - Auth */}
        <div className="flex flex-col justify-center p-10 bg-white z-10">
          {/* Tabs */}
          <div className="flex justify-center mb-8 space-x-4">
            <button
              onClick={() => setTab("login")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                tab === "login"
                  ? "bg-yellow-600 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setTab("signup")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                tab === "signup"
                  ? "bg-yellow-600 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Login Form */}
          {tab === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
                Welcome Back 👋
              </h2>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-600 focus:outline-none"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-600 focus:outline-none"
                  required
                />
                <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg font-semibold transition">
                  Login
                </button>
              </form>
            </motion.div>
          )}

          {/* Signup Form */}
          {tab === "signup" && (
            <motion.div
              key="signup"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
                Create Account ✨
              </h2>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-600 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-600 focus:outline-none"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-600 focus:outline-none"
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-600 focus:outline-none"
                  required
                />
                <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg font-semibold transition">
                  Sign Up
                </button>
              </form>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
