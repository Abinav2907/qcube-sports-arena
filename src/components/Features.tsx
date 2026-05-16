"use client";

import Reveal from "@/components/Reveal";
import {
  Dumbbell,
  Trophy,
  ParkingCircle,
  ShieldCheck,
  Users,
  Clock3,
} from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "Professional Coaching",
  },

  {
    icon: Dumbbell,
    title: "Premium Facilities",
  },

  {
    icon: ParkingCircle,
    title: "Parking Space",
  },

  {
    icon: ShieldCheck,
    title: "Safe Environment",
  },

  {
    icon: Users,
    title: "Community Events",
  },

  {
    icon: Clock3,
    title: "Flexible Timings",
  },
];

export default function Features() {
  return (
    <Reveal>

      <section className="py-20 px-8 bg-[#111111]">

        <h2 className="text-5xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="bg-[#1a1a1a] border border-gray-800 rounded-3xl p-10 hover:border-[#39FF14] transition duration-500 hover:-translate-y-2 glow"
              >

                <Icon
                  size={50}
                  className="text-[#39FF14] mb-6"
                />

                <h3 className="text-2xl font-bold">
                  {feature.title}
                </h3>

              </div>
            );
          })}

        </div>

      </section>

    </Reveal>
  );
}