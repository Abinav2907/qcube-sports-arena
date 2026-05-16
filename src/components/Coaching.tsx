"use client";

import Reveal from "@/components/Reveal";

const reviews = [
  {
    name: "Vikram M",
    role: "Badminton Coaching Student",
    review:
      "The coaching sessions here helped improve my footwork and match confidence significantly.",
  },

  {
    name: "Sanjana R",
    role: "Parent Review",
    review:
      "Excellent environment for children. The trainers are supportive and very professional.",
  },

  {
    name: "Ashwin K",
    role: "Weekend Turf Player",
    review:
      "One of the best sports arenas in Chennai with premium facilities and energetic atmosphere.",
  },
];

export default function Coaching() {
  return (
    <Reveal>

      <section className="py-20 px-6 md:px-10 bg-[#111111]">

        <div className="text-center mb-10">

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Coaching Reviews
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-8">
            Evening coaching sessions available from 4 PM to 6 PM.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-[#151515] border border-gray-800 rounded-3xl p-7 hover:border-[#39FF14] hover:-translate-y-2 transition duration-500 glow"
            >

              <div className="flex items-start justify-between mb-5">

                <div>

                  <h3 className="text-xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-sm text-[#39FF14] mt-1">
                    {item.role}
                  </p>

                </div>

                <div className="text-yellow-400 text-lg">
                  ★★★★★
                </div>

              </div>

              <p className="text-gray-400 leading-8 text-[15px]">
                “{item.review}”
              </p>

            </div>
          ))}

        </div>

      </section>

    </Reveal>
  );
}