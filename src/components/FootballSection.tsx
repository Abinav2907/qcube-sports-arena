"use client";

import Reveal from "@/components/Reveal";

export default function FootballSection() {
  return (
    <Reveal>

      <section className="py-20 px-6 md:px-10 bg-[#0f0f0f]">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Image */}
          <div className="overflow-hidden rounded-3xl border border-gray-800 glow">

            <img
              src="/images/football.jpg"
              alt="Football Arena"
              className="w-full h-[420px] object-cover hover:scale-110 transition duration-700"
            />

          </div>

          {/* Content */}
          <div>

            <div className="inline-block mb-4 border border-[#39FF14]/30 bg-[#39FF14]/10 px-4 py-2 rounded-full">

              <p className="text-[#39FF14] text-sm font-semibold">
                Football Turf
              </p>

            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">

              Premium Football
              <span className="text-[#39FF14]"> Arena </span>

            </h2>

            <p className="text-gray-400 text-lg leading-8 mb-8">

              Experience energetic football matches with premium turf,
              floodlights, night gameplay and exciting weekend matches.

            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-5 mb-10">

              <div className="bg-[#151515] border border-gray-800 rounded-2xl p-5">

                <h3 className="text-[#39FF14] text-2xl font-bold">
                  24/7
                </h3>

                <p className="text-gray-400 mt-2 text-sm">
                  Weekend Access
                </p>

              </div>

              <div className="bg-[#151515] border border-gray-800 rounded-2xl p-5">

                <h3 className="text-[#39FF14] text-2xl font-bold">
                  Pro
                </h3>

                <p className="text-gray-400 mt-2 text-sm">
                  Floodlights
                </p>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">

              <a
                href="https://wa.me/919345946465"
                target="_blank"
                className="bg-[#39FF14] text-black px-8 py-4 rounded-xl font-bold text-center hover:scale-105 transition duration-300"
              >
                Book Football Turf
              </a>

              <a
                href="tel:9345946465"
                className="border border-white/20 bg-white/5 px-8 py-4 rounded-xl text-center hover:bg-white hover:text-black transition duration-300"
              >
                Call For Booking
              </a>

            </div>

          </div>

        </div>

      </section>

    </Reveal>
  );
}