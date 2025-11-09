"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="EasyPaisa Logo" width={44} height={44} className="object-contain" />
          <div className="font-extrabold text-lg" style={{ color: "var(--ep-green)" }}>
            Easy<span className="text-gray-800">Paisa</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="hidden md:block">
          <Link href="/get-app" className="px-4 py-2 rounded-full bg-[var(--ep-green)] text-white font-semibold hover:opacity-95 transition">
            Get App
          </Link>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <details className="relative">
            <summary className="cursor-pointer px-2 py-1 rounded-md text-gray-700">Menu</summary>
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg p-2">
              <Link href="/" className="block py-2 px-2 rounded hover:bg-gray-100">Home</Link>
              <Link href="/about" className="block py-2 px-2 rounded hover:bg-gray-100">About</Link>
              <Link href="/contact" className="block py-2 px-2 rounded hover:bg-gray-100">Contact</Link>
              <Link href="/get-app" className="block mt-2 py-2 px-2 rounded bg-[var(--ep-green)] text-white text-center">Get App</Link>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
