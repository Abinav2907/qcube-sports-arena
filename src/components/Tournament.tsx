export default function Tournament() {
  return (
    <section className="py-28 px-8 bg-[#111111] text-center">

      <h2 className="text-5xl font-bold mb-8">
        Upcoming Tournaments
      </h2>

      <div className="max-w-4xl mx-auto bg-[#1a1a1a] border border-gray-800 rounded-3xl p-12 hover:border-[#39FF14] transition duration-500">

        <h3 className="text-3xl font-bold mb-6 text-[#39FF14]">
          Weekend Turf Championship
        </h3>

        <p className="text-gray-400 leading-9 text-lg mb-8">
          Join exciting football and cricket tournaments every weekend with
          competitive matches, energetic atmosphere and exciting rewards.
        </p>

        <a
          href="https://wa.me/919345946465"
          target="_blank"
          className="bg-[#39FF14] text-black px-8 py-4 rounded-xl font-bold inline-block"
        >
          Register Now
        </a>

      </div>
    </section>
  );
}