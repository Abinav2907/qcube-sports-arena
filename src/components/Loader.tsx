"use client";

import { useEffect, useState } from "react";

export default function Loader() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-black z-[999999] flex flex-col items-center justify-center">

      <h1 className="text-5xl md:text-7xl font-extrabold text-[#39FF14] animate-pulse">
        GQube
      </h1>

      <p className="mt-5 text-gray-400 tracking-[6px] uppercase text-sm">
        Sports Arena
      </p>

    </div>
  );
}