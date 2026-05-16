"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-[999999] bg-black/90 border-b border-gray-800">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-[#39FF14] text-xl md:text-2xl font-bold">
            GQube Sports Arena
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-white font-medium">

          <Link href="/">Home</Link>

          <Link href="/about">About</Link>

          <Link href="/gallery">Gallery</Link>

          <Link href="/contact">Contact</Link>

          <a
            href="https://wa.me/919345946465"
            target="_blank"
            className="bg-[#39FF14] text-black px-5 py-2 rounded-xl font-bold hover:scale-105 transition"
          >
            Book Now
          </a>

        </div>

        {/* Mobile Menu */}
        <details className="md:hidden relative">

          <summary className="list-none text-white text-3xl cursor-pointer">
            ☰
          </summary>

          <div className="absolute right-0 mt-4 w-56 bg-[#111111] border border-gray-800 rounded-2xl p-5 flex flex-col gap-5 text-white shadow-2xl">

            <Link href="/">Home</Link>

            <Link href="/about">About</Link>

            <Link href="/gallery">Gallery</Link>

            <Link href="/contact">Contact</Link>

            <a
              href="https://wa.me/919345946465"
              target="_blank"
              className="bg-[#39FF14] text-black px-5 py-3 rounded-xl font-bold text-center"
            >
              Book Now
            </a>

          </div>

        </details>

      </div>

    </nav>
  );
}