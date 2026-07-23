"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          MAI
        </Link>

        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link href="#">Find Traders</Link>
          <Link href="#">Post a Project</Link>
          <Link href="#">Services</Link>
          <Link href="#">Blog</Link>
        </nav>

        <div className="flex gap-4">
          <button className="px-4 py-2 text-blue-600 font-medium">
            Login
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}