"use client";

export default function Hero() {
  return (
    <section
      className="relative min-h-[88vh] flex items-center justify-center overflow-hidden px-4"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto pt-20 pb-10">

        {/* Badge */}
        <div className="inline-block mb-4 border border-[#39FF14]/20 bg-[#39FF14]/10 px-4 py-2 rounded-full">

          <p className="text-[10px] sm:text-xs text-[#39FF14] font-semibold">
            Chennai • Premium Sports Destination
          </p>

        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight max-w-4xl mx-auto">

          Chennai’s Ultimate

          <span className="text-[#39FF14] block">
            Sports Arena
          </span>

          Experience

        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-sm sm:text-base text-gray-300 leading-7 max-w-2xl mx-auto">

          Premium badminton courts, football arena,
          cricket turf and coaching programs.

        </p>

        {/* Buttons */}
        <div className="mt-7 flex flex-col sm:flex-row gap-4 justify-center items-center">

          <a
            href="https://wa.me/919345946465"
            target="_blank"
            className="bg-[#39FF14] text-black px-6 py-3 rounded-xl font-bold hover:scale-105 transition duration-300"
          >
            Book a Slot
          </a>

          <a
            href="https://instagram.com/gqubesportsarena"
            target="_blank"
            className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white hover:text-black transition duration-300"
          >
            Explore Arena
          </a>

        </div>

      </div>

    </section>
  );
}