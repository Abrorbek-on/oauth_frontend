'use client'
import React from "react";
import { Mail, Lock, User } from "lucide-react";
import Link from "next/link";
import google from "/public/photo_2025-09-24_15-48-24.jpg"
import github from "/public/download.png"
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";

function Register() {
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push('http://localhost:3000/google/callback')
    await axios('http://localhost:3000/google/callback').then(data => console.log(data))
  }

  async function handleSubmitGithub(e: React.FormEvent) {
    e.preventDefault();
    router.push('http://localhost:3000/github/callback')
    await axios('http://localhost:3000/github/callback').then(data => console.log(data))
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="w-72 h-72 bg-white/10 rounded-full absolute -top-10 -left-10 blur-3xl animate-pulse"></div>
        <div className="w-72 h-72 bg-white/10 rounded-full absolute bottom-0 right-0 blur-3xl animate-pulse"></div>
      </div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 relative z-10">
        <div className="text-center ">
          <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
          <p className="text-gray-500">Join us today! It’s quick & easy</p>
        </div>
        <div className="py-5 border flex justify-center items-center gap-[50px]">
          <Image src={google} onClick={handleSubmit} alt="google" className="w-10 hover:scale-[1.2] transition-all duration-200"></Image>
          <Image src={github} onClick={handleSubmitGithub} alt="google" className="w-10 hover:scale-[1.2] transition-all duration-200"></Image>
        </div>
        <form className="space-y-4">
          <div className="flex items-center border rounded-xl px-3 py-2 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-400">
            <User className="text-gray-400 w-5 h-5 mr-2" />
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          <div className="flex items-center border rounded-xl px-3 py-2 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-400">
            <Mail className="text-gray-400 w-5 h-5 mr-2" />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          <div className="flex items-center border rounded-xl px-3 py-2 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-400">
            <Lock className="text-gray-400 w-5 h-5 mr-2" />
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          <div className="flex items-center border rounded-xl px-3 py-2 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-400">
            <Lock className="text-gray-400 w-5 h-5 mr-2" />
            <input
              type="password"
              placeholder="Confirm Password"
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all shadow-md"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?

          <Link href='/login' className="text-indigo-600 font-semibold hover:underline">
            Sign In
          </Link>

        </p>
      </div>
    </div>
  );
}

export default Register;
