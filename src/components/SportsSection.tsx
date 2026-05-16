"use client";

import Reveal from "@/components/Reveal";
import { motion } from "framer-motion";

const sports = [
  {
    title: "Badminton Courts",
    image: "/images/badminton.jpg",
    description:
      "Professional indoor badminton courts with premium flooring, lighting and coaching support.",
    timing:
      "Available daily • Coaching 4 PM – 6 PM",
  },

  {
    title: "Cricket Turf",
    image: "/images/cricket.jpg",
    description:
      "High-quality cricket turf with floodlights for practice matches and tournaments.",
    timing:
      "24-hour weekend availability",
  },
];

export default function SportsSection() {
  return (
    <Reveal>

      <section className="py-20 px-8">

        {/* Heading */}
        <div className="text-center mb-10">

          <h2 className="text-5xl font-bold mb-4">
            Sports Facilities
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-8">

            Experience premium sports infrastructure designed for athletes,
            fitness enthusiasts and competitive gameplay.

          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {sports.map((sport, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-[#121212] border border-gray-800 rounded-3xl overflow-hidden hover:border-[#39FF14] transition duration-500 glow"
            >

              {/* Image */}
              <div className="overflow-hidden relative">

                <img
                  src={sport.image}
                  alt={sport.title}
                  className="w-full h-[420px] object-cover hover:scale-110 transition duration-700"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                {/* Text Overlay */}
                <div className="absolute bottom-6 left-6">

                  <p className="text-[#39FF14] text-sm font-semibold mb-2">
                    Premium Facility
                  </p>

                  <h3 className="text-4xl font-bold">
                    {sport.title}
                  </h3>

                </div>

              </div>

              {/* Bottom Content */}
              <div className="p-7">

                <p className="text-gray-400 leading-8 mb-6">
                  {sport.description}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">

                  <div className="text-sm text-[#39FF14]">
                    {sport.timing}
                  </div>

                  <a
                    href="https://wa.me/919345946465"
                    target="_blank"
                    className="bg-[#39FF14] text-black px-5 py-3 rounded-xl font-bold hover:scale-105 transition"
                  >
                    Book Now
                  </a>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

    </Reveal>
  );
}